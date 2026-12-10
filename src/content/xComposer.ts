const POST_PATH = "/compose/post";
const POST_LINK = `a[data-testid="SideNav_NewTweet_Button"][href="${POST_PATH}"]`;
const X_WEB_POST_LINK = `a#sidebar-compose-post[href="${POST_PATH}"]`;

// x-web 的主页也有编辑器和文件输入，只在发帖弹窗内查找。
const COMPOSER_SELECTORS = [
  {
    dialog: '[role="dialog"]',
    editor: '[contenteditable="true"][data-testid="tweetTextarea_0"]',
    mediaInput: 'input[type="file"][data-testid="fileInput"][multiple]',
    attachments: '[data-testid="attachments"]',
  },
  {
    dialog: '[role="dialog"][data-slot="xds-modal-surface"]',
    editor: 'textarea[aria-multiline="true"][aria-autocomplete="list"]',
    mediaInput: 'input[type="file"][multiple]',
    attachments: "[data-media-tile]",
  },
];

function waitForPage<T>(
  read: () => T | undefined,
  timeout: number,
  signal: AbortSignal,
): Promise<T | undefined> {
  return new Promise((resolve) => {
    const observer = new MutationObserver(check);
    const timer = window.setTimeout(finish, timeout);

    function finish(value?: T) {
      observer.disconnect();
      window.clearTimeout(timer);
      signal.removeEventListener("abort", finishOnAbort);
      resolve(value);
    }

    function finishOnAbort() {
      finish();
    }

    function check() {
      const value = read();
      if (value !== undefined) finish(value);
    }

    if (signal.aborted) {
      finish();
      return;
    }
    signal.addEventListener("abort", finishOnAbort, { once: true });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
    });
    check();
  });
}

function findComposer() {
  for (const selectors of COMPOSER_SELECTORS) {
    const dialogs = document.querySelectorAll<HTMLElement>(selectors.dialog);
    for (const dialog of Array.from(dialogs).reverse()) {
      const editor = dialog.querySelector<HTMLElement>(selectors.editor);
      if (editor && editor.getClientRects().length) {
        return { dialog, editor, selectors };
      }
    }
  }
}

function hasDraft(composer: NonNullable<ReturnType<typeof findComposer>>) {
  const { dialog, editor, selectors } = composer;
  const text =
    editor instanceof HTMLTextAreaElement ? editor.value : editor.textContent;
  return Boolean(text?.trim() || dialog.querySelector(selectors.attachments));
}

export async function fillXComposer(files: File[], signal: AbortSignal) {
  const onPostPage = location.pathname === POST_PATH;
  const existing = findComposer();
  if (
    (!onPostPage && (existing || location.pathname.startsWith("/compose/"))) ||
    (onPostPage && existing && hasDraft(existing))
  ) {
    return "postComposerDraft";
  }

  if (!onPostPage) {
    const link =
      document.querySelector<HTMLAnchorElement>(POST_LINK) ??
      document.querySelector<HTMLAnchorElement>(X_WEB_POST_LINK);
    if (!link) return "postComposerUnavailable";
    link.click();
  }
  const composer = await waitForPage(
    () => {
      if (location.pathname !== POST_PATH) return;
      const current = findComposer();
      if (!current) return;
      const input = current.dialog.querySelector<HTMLInputElement>(
        current.selectors.mediaInput,
      );
      if (input) return { ...current, input };
    },
    5_000,
    signal,
  );
  if (
    !composer ||
    signal.aborted ||
    !composer.input.isConnected ||
    location.pathname !== POST_PATH
  ) {
    return "postComposerUnavailable";
  }
  if (hasDraft(composer)) return "postComposerDraft";

  const { input } = composer;
  const transfer = new DataTransfer();
  files.forEach((file) => transfer.items.add(file));
  input.files = transfer.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));

  const readyEditor = await waitForPage(
    () => {
      if (location.pathname !== POST_PATH) return;
      const current = findComposer();
      if (!current) return;
      const previews = current.dialog.querySelectorAll(
        `${current.selectors.attachments} img[src]`,
      );
      if (previews.length === files.length) return current.editor;
    },
    12_000,
    signal,
  );
  if (!readyEditor) return "postComposerAttachments";
  readyEditor.focus();
}
