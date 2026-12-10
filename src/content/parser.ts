import { mountUI, initToaster } from "../ui";
import { recommendLayout } from "../core/layout";
import { ImageNode, StitchTask } from "../core/types";
import { t } from "../core/i18n";
import { toast } from "sonner";

const LEGACY_TWEET = 'article[data-testid="tweet"]';
const FOREIGN_CONTENT =
  'div[role="link"], div[data-testid="quoteTweet"], [data-slot="embedded-tweet-frame"], form';
const ACTION_GROUP = 'div[role="group"]';
const LEGACY_REPLY = '[data-testid="reply"]';
const X_WEB_REPLY = '[data-engagement-action="reply"]';
const STATUS_PATH = /^\/([A-Za-z0-9_]+)\/status\/(\d+)\/?$/;

export function parseTweets(root: ParentNode = document) {
  const articles = Array.from(root.querySelectorAll<HTMLElement>("article"));
  const containingArticle =
    root instanceof Element ? root.closest("article") : null;
  if (containingArticle) articles.unshift(containingArticle);

  const tweets = new Set<HTMLElement>();
  for (const article of articles) {
    const tweet = resolveTweet(article);
    if (tweet) tweets.add(tweet);
  }
  for (const tweet of tweets) {
    if (getOwnPhotos(tweet).length) injectStitchButton(tweet);
  }
}

function resolveTweet(article: HTMLElement) {
  if (article.closest(FOREIGN_CONTENT)) return;

  const parentArticle = article.parentElement?.closest("article");
  if (!parentArticle) return getRepostedTweet(article) ?? article;

  // x-web 转发的直接子 article 是唯一可作为独立推文处理的嵌套 article。
  if (
    !parentArticle.parentElement?.closest("article") &&
    getRepostedTweet(parentArticle) === article
  )
    return article;
}

function getRepostedTweet(article: HTMLElement) {
  if (article.matches(LEGACY_TWEET)) return;

  const inner = article.querySelector<HTMLElement>(":scope > article");
  if (
    inner &&
    getOwnElements(article, 'svg[data-icon="icon-repost-fill"]').some(
      (icon) => !icon.closest(ACTION_GROUP),
    )
  ) {
    return inner;
  }
}

function isOwnElement(tweet: HTMLElement, element: Element) {
  return (
    element.closest("article") === tweet && !element.closest(FOREIGN_CONTENT)
  );
}

function getOwnElements<T extends Element = Element>(
  tweet: HTMLElement,
  selector: string,
) {
  return Array.from(tweet.querySelectorAll<T>(selector)).filter((element) =>
    isOwnElement(tweet, element),
  );
}

function getOwnPhotos(tweet: HTMLElement): Element[] {
  const photos = getOwnElements(tweet, 'div[data-testid="tweetPhoto"]');
  if (photos.length) return photos;

  return getOwnElements(tweet, 'a[data-engagement-action="media"]').filter(
    (photo) => photo.querySelector("img"),
  );
}

function getActionBar(tweet: HTMLElement) {
  if (tweet.matches(LEGACY_TWEET)) {
    const [labeledGroup] = getOwnElements(tweet, `${ACTION_GROUP}[aria-label]`);
    if (labeledGroup) return labeledGroup;
  }

  for (const selector of [
    LEGACY_REPLY,
    `${X_WEB_REPLY}, [data-engagement-action="retweet"], [data-engagement-action="like"]`,
  ]) {
    for (const action of getOwnElements(tweet, selector)) {
      const group = action.closest(ACTION_GROUP);
      if (group && isOwnElement(tweet, group)) return group;
    }
  }
}

/**
 * Inject "Stitch" button (SVG Icon version) into the tweet
 */
function injectStitchButton(tweet: HTMLElement) {
  const actionBar = getActionBar(tweet);
  if (!actionBar || actionBar.querySelector(".x-puzzle-kit-btn")) return;

  const container = createButtonContainer();
  const innerBtn = createInnerButton();
  const iconWrapper = createIconWrapper();
  const svg = createStitchIcon();

  // 图标尺寸跟随 X 的原生操作图标：时间线 18.75px，推文详情 22.5px。
  // 写进变量后，盒子宽度和悬停圆圈（图标 + 16px）都按同一个尺寸算。
  const referenceIcon =
    actionBar.querySelector(`${LEGACY_REPLY} svg`) ??
    actionBar.querySelector(`${X_WEB_REPLY} svg`) ??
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

function getTweetSource(tweet: HTMLElement) {
  const tweetLink = getOwnElements(tweet, "time")
    .map((time) => time.closest("a"))
    .find((link) => link && isOwnElement(tweet, link));
  if (tweetLink?.href) {
    try {
      const url = new URL(tweetLink.href, window.location.href);
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length >= 3 && parts[1] === "status") {
        return { artistHandle: parts[0], tweetId: parts[2] };
      }
    } catch (e) {
      console.warn("Failed to parse tweet link:", e);
    }
  }

  for (const link of getOwnElements<HTMLAnchorElement>(
    tweet,
    'a[href*="/status/"]',
  )) {
    if (link.closest(ACTION_GROUP) || link.querySelector("img")) continue;

    const path = link
      .getAttribute("href")
      ?.replace(/^https?:\/\/x\.com(?=\/)/i, "");
    const match = path?.match(STATUS_PATH);
    if (match) return { artistHandle: match[1], tweetId: match[2] };
  }

  const match = window.location.pathname.match(STATUS_PATH);
  return {
    artistHandle: match?.[1] ?? "unknown",
    tweetId: match?.[2] ?? "unknown",
  };
}

async function handleStitchClick(tweet: HTMLElement) {
  // 点击时重新收集延迟渲染的轮播图片。
  const photos = getOwnPhotos(tweet);
  const { artistHandle, tweetId } = getTweetSource(tweet);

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
