import { expect, test, type Page } from "@playwright/test";
import { ADDED, DETAIL, fakeApi, PLAYLIST_ID, PLAYLIST_SUMMARY, PLAYLISTS } from "./fixtures";

/** Three playlists whose order differs by title, by DRM count and as the server sends them. */
const THREE = {
  playlists: [
    { ...PLAYLIST_SUMMARY, id: "22222222-2222-4222-8222-222222222222", title: "Middle Crate" },
    {
      ...PLAYLIST_SUMMARY,
      id: "33333333-3333-4333-8333-333333333333",
      title: "Zebra Crate",
      trackCount: 1204,
      counts: { native: 300, gate: 804, buy: 100, none: 0 },
      downloads: { count: 0, bytes: 0 },
      drmCount: 804,
    },
    {
      ...PLAYLIST_SUMMARY,
      id: "44444444-4444-4444-8444-444444444444",
      title: "Alpha Crate",
      owner: null,
      trackCount: 9,
      counts: { native: 0, gate: 9, buy: 0, none: 0 },
      drmCount: 9,
    },
  ],
};

const rowTitles = (page: Page) =>
  page.getByRole("table", { name: "Playlists" }).getByRole("link").allTextContents();

/** Answers DELETE on the fixture playlist, and lists nothing once it succeeded. */
async function fakeDelete(page: Page, status: number, body: unknown): Promise<void> {
  let deleted = false;
  await page.route(`**/api/playlists/${PLAYLIST_ID}`, (route) => {
    if (route.request().method() !== "DELETE") return route.fallback();
    deleted = status === 200;
    return route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
  });
  await page.route("**/api/playlists", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(deleted ? { playlists: [] } : PLAYLISTS),
    }),
  );
}

test.beforeEach(async ({ page }) => {
  await fakeApi(page, { playlists: PLAYLISTS });
});

test("deleting a playlist says what it removes, asks first, then removes it", async ({ page }) => {
  await fakeDelete(page, 200, { deletedFiles: 1, freedBytes: 8_912_896 });
  await page.goto("/playlists");

  await page.getByRole("button", { name: "Delete Fixture Crate" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Delete Fixture Crate?");
  await expect(dialog).toContainText("1 downloaded file (8.9 MB)");

  // Keeping it changes nothing.
  await dialog.getByRole("button", { name: "Keep it" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("table", { name: "Playlists" })).toContainText("Fixture Crate");

  await page.getByRole("button", { name: "Delete Fixture Crate" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete playlist" }).click();

  // The deleted row took its button with it, so the notice takes the focus.
  const notice = page.getByText("Deleted Fixture Crate and its 1 file (8.9 MB).");
  await expect(notice).toBeVisible();
  await expect(notice).toBeFocused();
  await expect(page.getByText(/No playlists yet/)).toBeVisible();
});

test("the playlists sort by any column, and a third click returns the server's order", async ({
  page,
}) => {
  await fakeApi(page, { playlists: THREE });
  await page.goto("/playlists");
  await expect(page.getByText("3 playlists 1,219 tracks 2 on disk (17.8 MB)")).toBeVisible();
  expect(await rowTitles(page)).toEqual(["Middle Crate", "Zebra Crate", "Alpha Crate"]);

  // Thousands are grouped, and a playlist without an owner says so.
  const table = page.getByRole("table", { name: "Playlists" });
  await expect(table).toContainText("1,204");
  await expect(table).toContainText("Unknown owner");

  if ((page.viewportSize()?.width ?? 0) < 768) {
    // No column heads on a phone: the same sort is a menu.
    const menu = page.getByLabel("Sort", { exact: true });
    await menu.selectOption({ label: "Most DRM" });
    expect(await rowTitles(page)).toEqual(["Zebra Crate", "Alpha Crate", "Middle Crate"]);
    await menu.selectOption({ label: "Title" });
    expect(await rowTitles(page)).toEqual(["Alpha Crate", "Middle Crate", "Zebra Crate"]);
    await menu.selectOption({ label: "Last read" });
    expect(await rowTitles(page)).toEqual(["Middle Crate", "Zebra Crate", "Alpha Crate"]);
    return;
  }

  const drm = page.getByRole("columnheader", { name: "DRM" });
  await drm.getByRole("button").click();
  await expect(drm).toHaveAttribute("aria-sort", "descending");
  expect(await rowTitles(page)).toEqual(["Zebra Crate", "Alpha Crate", "Middle Crate"]);
  await drm.getByRole("button").click();
  await expect(drm).toHaveAttribute("aria-sort", "ascending");
  expect(await rowTitles(page)).toEqual(["Middle Crate", "Alpha Crate", "Zebra Crate"]);
  await drm.getByRole("button").click();
  await expect(drm).toHaveAttribute("aria-sort", "none");
  expect(await rowTitles(page)).toEqual(["Middle Crate", "Zebra Crate", "Alpha Crate"]);

  const title = page.getByRole("columnheader", { name: "Playlist" });
  await title.getByRole("button").click();
  await expect(title).toHaveAttribute("aria-sort", "ascending");
  expect(await rowTitles(page)).toEqual(["Alpha Crate", "Middle Crate", "Zebra Crate"]);
});

test("the playlists page does not scroll sideways, however long a title or the totals are", async ({
  page,
}) => {
  const long = {
    playlists: THREE.playlists.map((playlist) => ({
      ...playlist,
      title: `${playlist.title} with a very long name that goes on and on past any sensible width`,
      trackCount: 1_043_204,
      downloads: { count: 298_112, bytes: 24_051_816_857 },
    })),
  };
  await fakeApi(page, { playlists: long });
  await page.goto("/playlists");
  await expect(page.getByRole("table", { name: "Playlists" })).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test.describe("with no playlists", () => {
  test.beforeEach(async ({ page }) => {
    await fakeApi(page, { detail: DETAIL });
  });

  test("the first playlist is pasted right into the empty page", async ({ page }) => {
    const posted: unknown[] = [];
    await page.route("**/api/playlists", (route) => {
      if (route.request().method() !== "POST") return route.fallback();
      posted.push(route.request().postDataJSON());
      return route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(ADDED),
      });
    });
    await page.goto("/playlists");

    await page
      .getByLabel("SoundCloud playlist link")
      .fill("https://soundcloud.com/fixture-curator/sets/fixture-crate");
    await page.getByRole("button", { name: "Read playlist" }).click();

    await expect(page).toHaveURL(new RegExp(`/playlists/${PLAYLIST_ID}[?]skipped=1$`));
    expect(posted).toEqual([{ url: "https://soundcloud.com/fixture-curator/sets/fixture-crate" }]);
  });

  test("a link that is not a playlist is refused before anything is sent", async ({ page }) => {
    let posted = false;
    await page.route("**/api/playlists", (route) => {
      if (route.request().method() === "POST") posted = true;
      return route.fallback();
    });
    await page.goto("/playlists");

    await page.getByLabel("SoundCloud playlist link").fill("https://example.com/not-soundcloud");
    await page.getByRole("button", { name: "Read playlist" }).click();

    await expect(page.getByRole("alert").filter({ hasText: "SoundCloud playlist" })).toBeVisible();
    expect(posted).toBe(false);
  });
});

test("a playlist that is downloading cannot be deleted, and the dialog says why", async ({
  page,
}) => {
  await fakeDelete(page, 409, {
    error: {
      code: "playlist_busy",
      message:
        "A track from this playlist is downloading right now. Open the playlist, click Cancel, wait for that track to finish, then delete it.",
    },
  });
  await page.goto("/playlists");

  await page.getByRole("button", { name: "Delete Fixture Crate" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete playlist" }).click();

  await expect(page.getByRole("dialog").getByRole("alert")).toContainText("click Cancel");
  await page.getByRole("dialog").getByRole("button", { name: "Keep it" }).click();
  await expect(page.getByRole("table", { name: "Playlists" })).toContainText("Fixture Crate");
});
