import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { parseTweets } from "../src/content/parser";
import { mountUI } from "../src/ui";

vi.mock("../src/ui", () => ({
  mountUI: vi.fn(async () => {}),
  initToaster: vi.fn(async () => {}),
}));

const BUTTON = ".x-puzzle-kit-btn";
const MEDIA = 'a[data-engagement-action="media"]';
const REPLY = '[data-engagement-action="reply"]';
const GROUP = 'div[role="group"]';

// 原始 HTML 采集于 2026-12-09，来自 post-to-card 的 x-web 参考包。
function sample(name: string) {
  return readFileSync(
    new URL(`./fixtures/x-web/${name}.html`, import.meta.url),
    "utf8",
  );
}

function render(html: string, path = "/home") {
  const { document, Element, HTMLElement } = parseHTML(
    `<html><body>${html}</body></html>`,
  );
  vi.stubGlobal("document", document);
  vi.stubGlobal("Element", Element);
  vi.stubGlobal("HTMLElement", HTMLElement);
  vi.stubGlobal("window", { location: new URL(path, "https://x.com") });
  // LinkeDOM 不计算布局。操作栏间距使用同一组固定坐标。
  Element.prototype.getBoundingClientRect = vi
    .fn()
    .mockReturnValue({ right: 0 });
  vi.stubGlobal("getComputedStyle", (element: Element) => ({
    width: element.getAttribute("width") ?? "",
    marginRight: "0",
  }));
  return document;
}

function clickStitch(tweet: Element) {
  const button = tweet.querySelector<HTMLButtonElement>(`${BUTTON} button`)!;
  expect(button).toBeTruthy();
  button.click();
  expect(mountUI).toHaveBeenCalledTimes(1);
  return vi.mocked(mountUI).mock.calls[0][0];
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("x-web 推文", () => {
  it.each([
    [
      "02-detail-reply-or-second-article",
      "GianMattya",
      "2130471797061832751",
      1,
    ],
    ["06-multi-image-2", "woshiamio", "2130461112986738901", 2],
    ["08-carousel-10-photos-and-quote", "Genzoh1", "2130533649938301180", 10],
  ])(
    "从 %s 提取主帖图片和无 time 的来源",
    (name, artistHandle, tweetId, count) => {
      const document = render(`<main>${sample(name)}</main>`);
      const tweet = document.querySelector("article")!;
      const replyIcon = tweet.querySelector(`${REPLY} svg`)!;
      replyIcon.setAttribute("width", "18.75");

      parseTweets();
      parseTweets(tweet);

      expect(document.querySelectorAll(BUTTON)).toHaveLength(1);
      const button = tweet.querySelector<HTMLElement>(BUTTON)!;
      expect(button.parentElement).toBe(replyIcon.closest(GROUP));
      expect(button.style.getPropertyValue("--x-stitch-icon-size")).toBe(
        "18.75px",
      );

      const task = clickStitch(tweet);
      expect(task).toMatchObject({ artistHandle, tweetId });
      expect(task.userImages).toHaveLength(count);
      const ownThumbnails = Array.from(tweet.querySelectorAll(`${MEDIA} img`))
        .filter((image) => image.closest("article") === tweet)
        .map((image) => image.getAttribute("src"));
      expect(task.userImages.map((image) => image.thumbnailUrl)).toEqual(
        ownThumbnails,
      );
      expect(
        task.userImages.every((image) => image.source?.tweetId === tweetId),
      ).toBe(true);
      expect(
        new URL(task.userImages[0].originalUrl).searchParams.get("name"),
      ).toBe("orig");
    },
  );

  it("跳过只有带图引用的帖子和文章卡片封面", () => {
    const document = render(
      sample("07-quote-with-photo") + sample("03-timeline-photo"),
    );
    const quotedTweet = document.querySelector(
      '[data-slot="embedded-tweet-frame"] article',
    )!;
    const actionBar = document.querySelector(GROUP)!;
    quotedTweet.append(actionBar.cloneNode(true));

    parseTweets();
    parseTweets(quotedTweet);

    expect(document.querySelector(BUTTON)).toBeNull();
  });

  it("从晚到的图片找到转发内层推文，并且只注入一次", () => {
    const document = render(sample("12-repost-wrapper-double-article"));
    const outer = document.querySelector("article")!;
    const inner = outer.querySelector("article")!;
    const photo = inner.querySelector(MEDIA)!;
    photo.remove();
    parseTweets();
    expect(document.querySelector(BUTTON)).toBeNull();

    inner.append(photo);
    parseTweets(photo.querySelector("img")!);
    parseTweets(outer);

    expect(document.querySelectorAll(BUTTON)).toHaveLength(1);
    expect(inner.querySelector(BUTTON)?.parentElement).toBe(
      inner.querySelector(GROUP),
    );
    expect(clickStitch(inner)).toMatchObject({
      artistHandle: "HaygxcMLS",
      tweetId: "2130510608860914027",
      userImages: [
        expect.objectContaining({
          thumbnailUrl: photo.querySelector("img")?.src,
        }),
      ],
    });
  });

  it("详情页的回复框不能提供主帖图片、操作栏或来源", () => {
    const document = render(sample("01-detail-video-with-reply-form"));
    const tweet = document.querySelector("article")!;
    const form = tweet.querySelector("form")!;
    const actionBar = tweet.querySelector(GROUP)!;
    const photo = parseHTML(
      sample("02-detail-reply-or-second-article"),
    ).document.querySelector(MEDIA)!;

    tweet.prepend(form);
    form.append(photo.cloneNode(true), actionBar.cloneNode(true));
    form.insertAdjacentHTML(
      "afterbegin",
      '<a href="/viewer/status/111">1h</a>',
    );
    parseTweets(form);
    expect(document.querySelector(BUTTON)).toBeNull();

    tweet.append(photo);
    parseTweets(photo);

    expect(form.querySelector(BUTTON)).toBeNull();
    expect(actionBar.querySelector(BUTTON)).toBeTruthy();
    const task = clickStitch(tweet);
    expect(task).toMatchObject({
      artistHandle: "GianMattya",
      tweetId: "2130512000782626933",
    });
    expect(task.userImages).toHaveLength(1);
  });

  it.each([
    [
      '<a href="https://x.com/absolute/status/456/">时间</a>',
      "absolute",
      "456",
    ],
    ["", "from_location", "789"],
  ])("只接受纯状态链接，再回退到详情地址", (link, artistHandle, tweetId) => {
    const document = render(
      sample("06-multi-image-2"),
      "/from_location/status/789",
    );
    const tweet = document.querySelector("article")!;
    tweet
      .querySelector('a[href="/woshiamio/status/2130461112986738901"]')!
      .remove();
    tweet.insertAdjacentHTML(
      "afterbegin",
      `
      <a href="/wrong/status/111/photo/1">照片</a>
      <a href="/wrong/status/222/analytics">统计</a>
      <a href="https://example.com/wrong/status/333">外部站点</a>
      <a href="/wrong/status/444"><img src="https://pbs.twimg.com/media/card"></a>
      ${link}
    `,
    );
    tweet
      .querySelector(GROUP)!
      .insertAdjacentHTML(
        "afterbegin",
        '<a href="/wrong/status/555">操作栏</a>',
      );

    parseTweets();

    expect(clickStitch(tweet)).toMatchObject({ artistHandle, tweetId });
  });
});

it("responsive-web 优先使用旧版媒体、时间戳和操作栏", () => {
  const document = render(`
    <article data-testid="tweet">
      <div role="link">
        <a href="/quote/status/111"><time>引用</time></a>
        <div data-testid="tweetPhoto"><img src="https://pbs.twimg.com/media/quote"></div>
        <div role="group" aria-label="引用操作"><button data-testid="reply"></button></div>
      </div>
      <a href="/new/status/222">新版状态链接</a>
      <a href="/legacy/status/333"><time>主帖</time></a>
      <a data-engagement-action="media"><img src="https://pbs.twimg.com/media/new"></a>
      <div data-testid="tweetPhoto"><img src="https://pbs.twimg.com/media/legacy"></div>
      <div role="group"><button data-engagement-action="reply"></button></div>
      <div role="group" aria-label="主帖操作"><button data-testid="reply"><svg width="22.5"></svg></button></div>
    </article>
  `);
  const tweet = document.querySelector("article")!;

  parseTweets();

  const button = tweet.querySelector<HTMLElement>(BUTTON)!;
  expect(button.parentElement?.getAttribute("aria-label")).toBe("主帖操作");
  expect(button.style.getPropertyValue("--x-stitch-icon-size")).toBe("22.5px");
  const task = clickStitch(tweet);
  expect(task).toMatchObject({
    artistHandle: "legacy",
    tweetId: "333",
    userImages: [
      expect.objectContaining({
        thumbnailUrl: "https://pbs.twimg.com/media/legacy",
      }),
    ],
  });
});
