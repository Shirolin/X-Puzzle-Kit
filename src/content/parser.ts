import { mountUI, initToaster } from "../ui";
import { recommendLayout } from "../core/layout";
import { ImageNode, StitchTask } from "../core/types";
import { t } from "../core/i18n";
import { toast } from "sonner";

/**
 * Parse tweets on the page and inject stitch buttons
 */
export function parseTweets(root: ParentNode = document) {
  // 1. Check if the root element itself is a tweet
  if (root instanceof Element && root.matches('article[data-testid="tweet"]')) {
    processTweet(root as HTMLElement);
  }

  // 2. Find descendant tweets
  const tweets = root.querySelectorAll('article[data-testid="tweet"]');
  tweets.forEach((tweet) => processTweet(tweet as HTMLElement));
}

function processTweet(tweet: HTMLElement) {
  // Check if button is already injected
  if (tweet.querySelector(".x-puzzle-kit-btn")) return;

  // 单图也出按钮：点开就是「看大图 / 转格式 / 下载」，切图在组件里自己切。
  if (getOwnPhotos(tweet).length >= 1) {
    injectStitchButton(tweet);
  }
}

/**
 * 取推文自己的图片节点（X 支持单推文超过 4 张图，不设上限）。
 *
 * 被引用推文（引用/转评）渲染在 `div[role="link"]` 里，它的图片同样是
 * `div[data-testid="tweetPhoto"]`，不排除的话按钮会把两条推文的图混在一起拼。
 * 多层引用里更内层的媒体是 `a[data-testid="nestedQuotePreviewMedia"] > img`，
 * 本来就不匹配这个选择器。
 *
 * 只用 role="link" 区分即可：实测推文自己的图从不在 `div[role="link"]` 内，
 * 而引用推文的图所在的 `div[role="link"]` 一定带 User-Name / tweetText。
 * 不能用 `<a>` 区分——自己的图同样包在 `<a>` 里。
 */
function getOwnPhotos(tweet: HTMLElement): Element[] {
  return Array.from(tweet.querySelectorAll('div[data-testid="tweetPhoto"]')).filter(
    (photo) => !photo.closest('div[role="link"]'),
  );
}

/**
 * Inject "Stitch" button (SVG Icon version) into the tweet
 */
function injectStitchButton(tweet: HTMLElement) {
  // Find tweet action bar (where Retweet/Like buttons are)
  const actionBar =
    tweet.querySelector('div[role="group"][aria-label]') ??
    tweet.querySelector('[data-testid="reply"]')?.closest('div[role="group"]');
  if (!actionBar) return;

  const container = createButtonContainer();
  const innerBtn = createInnerButton();
  const iconWrapper = createIconWrapper();
  const svg = createStitchIcon();

  // 图标尺寸跟随 X 的原生操作图标：时间线 18.75px，推文详情 22.5px。
  // 写进变量后，盒子宽度和悬停圆圈（图标 + 16px）都按同一个尺寸算。
  const referenceIcon =
    actionBar.querySelector('[data-testid="reply"] svg') ??
    actionBar.querySelector("svg");
  // 用计算宽度而不是 getBoundingClientRect：操作栏尚未布局时（离屏、隐藏）
  // 也能拿到 18.75 / 22.5，不会退回默认值。
  const iconSize = referenceIcon
    ? parseFloat(getComputedStyle(referenceIcon).width) || 0
    : 0;
  if (iconSize > 0) {
    container.style.setProperty("--x-stitch-icon-size", `${iconSize}px`);
  }

  iconWrapper.append(svg);
  innerBtn.append(iconWrapper);
  container.append(innerBtn);

  innerBtn.onclick = async (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (innerBtn.classList.contains("x-loading")) return;

    // Enter loading state
    innerBtn.classList.add("x-loading");

    // Clear icon and show spinner
    iconWrapper.innerHTML = "";
    const spinner = document.createElement("div");
    spinner.className = "x-stitch-loading-spinner";
    iconWrapper.append(spinner);

    try {
      await handleStitchClick(tweet);
    } catch (err) {
      console.error("Stitch error:", err);
      // Handle extension context invalidated (common during dev)
      if (
        err instanceof Error &&
        err.message.includes("Extension context invalidated")
      ) {
        await initToaster();
        toast.error(t("extensionUpdatedRefresh"));
      } else {
        await initToaster();
        const errorMessage = err instanceof Error ? err.message : String(err);
        toast.error("Error: " + errorMessage);
      }
    } finally {
      // Restore state
      innerBtn.classList.remove("x-loading");
      iconWrapper.innerHTML = "";
      iconWrapper.append(svg);
    }
  };

  actionBar.appendChild(container);

  // X 的尾部图标（书签 → 分享）字形间距是 12px：操作栏自身的 4px gap 加上
  // 前一个图标盒子的右侧留白。我们的盒子没有内边距，所以补一格 margin-left；
  // 前一个按钮若是同样带内边距的扩展按钮（如 post-to-card 的 34.75px 盒子），
  // 它的留白已经占掉这部分，就不再补，两种顺序下的间距都是 12px。
  const previous = container.previousElementSibling;
  const previousIcon =
    previous instanceof Element ? previous.querySelector("svg") : null;
  if (previous instanceof HTMLElement && previousIcon) {
    const trailing =
      previous.getBoundingClientRect().right -
      previousIcon.getBoundingClientRect().right +
      (parseFloat(getComputedStyle(previous).marginRight) || 0);
    container.style.marginLeft = `${Math.max(0, 8 - trailing)}px`;
  }
}

function createButtonContainer() {
  const container = document.createElement("div");
  container.className = "x-puzzle-kit-btn";
  return container;
}

function createInnerButton() {
  // 真按钮而不是 div[role=button]：X 操作栏里本来就都是 button，
  // 键盘的 Enter / Space 也就不用自己再补一份。
  const innerBtn = document.createElement("button");
  innerBtn.type = "button";
  innerBtn.title = t("stitchBtnTitle");
  innerBtn.setAttribute("aria-label", t("stitchBtnTitle"));
  innerBtn.className = "x-stitch-btn-inner";
  return innerBtn;
}

function createIconWrapper() {
  const iconWrapper = document.createElement("div");
  iconWrapper.className = "x-stitch-icon-wrapper";
  return iconWrapper;
}

function createStitchIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.classList.add("x-stitch-svg");

  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("stroke", "currentColor");
  g.setAttribute("stroke-width", "1.75"); // 与 X 操作栏图标的线宽一致
  g.setAttribute("stroke-linecap", "round");
  g.setAttribute("stroke-linejoin", "round");

  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", "1.5");
  rect.setAttribute("y", "1.5");
  rect.setAttribute("width", "21");
  rect.setAttribute("height", "21");
  rect.setAttribute("rx", "3");

  const line1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line1.setAttribute("x1", "12");
  line1.setAttribute("y1", "1.5");
  line1.setAttribute("x2", "12");
  line1.setAttribute("y2", "22.5");

  const line2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line2.setAttribute("x1", "1.5");
  line2.setAttribute("y1", "12");
  line2.setAttribute("x2", "22.5");
  line2.setAttribute("y2", "12");

  const p1 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p1.setAttribute("d", "M7.5 7.5 L4.5 4.5 M7.5 7.5 V4.5 M7.5 7.5 H4.5");

  const p2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p2.setAttribute("d", "M16.5 7.5 L19.5 4.5 M16.5 7.5 V4.5 M16.5 7.5 H19.5");

  const p3 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p3.setAttribute("d", "M7.5 16.5 L4.5 19.5 M7.5 16.5 V19.5 M7.5 16.5 H4.5");

  const p4 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p4.setAttribute(
    "d",
    "M16.5 16.5 L19.5 19.5 M16.5 16.5 V19.5 M16.5 16.5 H19.5",
  );

  g.append(rect, line1, line2, p1, p2, p3, p4);
  svg.append(g);
  return svg;
}

/**
 * Logic handling stitch button click
 */
async function handleStitchClick(tweet: HTMLElement) {
  // 点击时再实时收集图片节点，避免轮播/延迟渲染导致早期注入时抓不全
  const photos = getOwnPhotos(tweet);

  // Extract artist handle and tweet ID
  let artistHandle = "unknown";
  let tweetId = "unknown";

  const timeElement = tweet.querySelector("time");
  const tweetLink = timeElement?.closest("a") as HTMLAnchorElement | null;
  if (tweetLink?.href) {
    try {
      const url = new URL(tweetLink.href);
      const parts = url.pathname.split("/").filter(Boolean);
      // Expected: ["username", "status", "id"]
      if (parts.length >= 3 && parts[1] === "status") {
        artistHandle = parts[0];
        tweetId = parts[2];
      }
    } catch (e) {
      console.warn("Failed to parse tweet link:", e);
    }
  }

  const imageNodes: ImageNode[] = Array.from(photos)
    .map((photo, index) => {
      const img = photo.querySelector("img");
      if (!img) return null;

      let originalUrl = img.src;
      try {
        const url = new URL(img.src);
        if (
          url.hostname === "pbs.twimg.com" &&
          url.pathname.startsWith("/media/")
        ) {
          url.searchParams.set("name", "orig");
          originalUrl = url.toString();
        }
      } catch (e) {
        console.warn("Parse image URL error:", e);
      }

      return {
        id: index.toString(),
        originalUrl: originalUrl,
        thumbnailUrl: img.src,
        width: img.naturalWidth || 1000,
        height: img.naturalHeight || 1000,
        visible: true,
        source: {
          tweetId,
          artistHandle,
        },
      };
    })
    .filter((n) => n !== null) as ImageNode[];

  if (imageNodes.length === 0) return;

  const layout = recommendLayout(imageNodes);

  const task: StitchTask = {
    taskId: Date.now().toString(),
    tweetId: tweetId,
    artistHandle: artistHandle,
    pageTitle: document.title,
    userImages: imageNodes,
    layout: layout,
    outputFormat: "png",
    backgroundColor: "transparent",
    globalGap: 0,
  };

  await mountUI(task);
}
