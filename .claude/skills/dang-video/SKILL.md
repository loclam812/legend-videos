---
name: dang-video
description: Use when a finished video of this repo has to be uploaded or scheduled on YouTube Studio or as a Facebook reel in Meta Business Suite ("đăng", "lên lịch", "hẹn giờ", "up video", "schedule the Short"), when a scheduled video has to move to another date or time, or when someone asks whether a scheduled video will really go out at the hour asked.
---

# Uploading and scheduling a video

A schedule is done when it has been read back from the saved video, not from the form. On 2026-12-23 the upload form
showed 12:00 and YouTube saved 00:00; the same day Facebook's hour field wrapped to 12:00 AM. Neither showed an error.

The scripts beside this file are the steps that worked that day, in a hidden tab, with Studio in Vietnamese and Business
Suite in English. Run them; do not retype them from memory.

## Before the first call

Stop and ask the user when any of these does not hold:

- The user has asked for this video, on this channel, with a date and an hour stated outright. "Trưa mai" is not an hour:
  take the series' slot from its file and ask. One request covers one video.
- The user has named the Chrome profile (`chrome-loc`, `chrome-chongster`, `chrome-silentium`). Truyện Giấy's Studio and
  Facebook page were signed in under `chrome-silentium` on 2026-12-23, which is a fact to offer, not a choice to make.
- The story's section in its `kenh/dang/` file exists and gives the title and caption. Read the head of that file too:
  each series states its playlist, slot, disclaimer line and Facebook caption form there (Vô Đối 19:00 with
  `Tập N | <title>. <caption>`; the nostalgia series 12:00 with `<title without " #shorts">. <caption>`; all UTC+7).
  The file wins over a title quoted from memory.
- The slot is free: no other video of that channel is recorded in `kenh/dang/` for the same date and hour.
- `<folder>/<folder>.mp4` exists and is newer than the story's `loi.js`, `canh.js` and `anh/`. An older mp4 is a stale cut.
- The video belongs on the channel. Truyện Giấy takes Vô Đối and the two nostalgia series only; nothing of another
  channel is posted or tried there.

The description on YouTube is the caption, a blank line, then the series' disclaimer line. The Facebook caption has no
disclaimer line.

Never upload a test video to a real channel to try a step out: a cancelled upload still leaves a draft.
`browser_file_upload` of the `chrome-*` servers took a 36 MB file; the 10 MB limit in older notes belonged to another
tool, so no re-encode is needed.

## The tools

The browser tools are `mcp__<profile>__browser_tabs`, `..._run_code_unsafe`, `..._file_upload` and
`..._handle_dialog`. They are deferred: load them in one `ToolSearch` (`select:` with all four). Open one tab with
`browser_tabs` (`action: "new"`) and use it for both sites, YouTube first; never a tab the user opened. When done,
send it to `about:blank`. Two sessions on one profile fight for its one extension connection: the loser's calls hang or
fail with "did not connect". Then tell the user; do not switch to another profile.

## The job

Every script reads one JSON object from `sessionStorage` under the key `dang`. Storage belongs to a site, so set it once
on each site:

```js
async (page) => {
  await page.goto('https://studio.youtube.com/', { waitUntil: 'commit', timeout: 20000 });
  await page.locator('#entity-name').waitFor({ state: 'attached', timeout: 30000 });
  await page.evaluate((job) => sessionStorage.setItem('dang', job), JSON.stringify({
    channel: 'Truyện Giấy',              // Studio's channel name, compared before anything is uploaded
    title: '... #shorts',
    description: 'caption\n\ndisclaimer line',
    playlist: 'Chuyện quán net chú Ba',  // exact name; leave out for none
    date: '2026-12-29', time: '12:00',   // 24 h; YouTube offers quarter hours only
    replaces: 'oldVideoId',              // only for a recut that keeps the old video's title; leave out otherwise
    fbPage: 'Truyện Giấy',
    fbCaption: 'title. caption #tags',
  }));
  return page.url();
}
```

For Facebook, the same call with `https://business.facebook.com/latest/reels_composer` and
`await page.waitForTimeout(9000)` in place of the `waitFor` line; the URL it returns has gained the page's `asset_id`
(Truyện Giấy: `1476854698850001`). `page.goto` needs `waitUntil: 'commit'` on both sites: the default never returns in a
hidden tab. A timeout on `#entity-name` usually means a sign-in page: tell the user.

To add a field later (an `id` for `youtube-reschedule.js`):
`sessionStorage.setItem('dang', JSON.stringify({ ...JSON.parse(sessionStorage.getItem('dang')), id: '<id>' }))`.

## YouTube Studio

Each script is run with `browser_run_code_unsafe` and `filename` set to its absolute path.

| Call | A good result |
|---|---|
| set the job (`code`) | a URL `studio.youtube.com/channel/UC...` |
| `youtube-1-open.js` | "file chooser open on Truyện Giấy"; a wrong channel throws: tell the user |
| `browser_file_upload` with `paths: [<the mp4>]` | |
| `youtube-2-fill.js` | `checks` reads `Bản quyền \| Không phát hiện vấn đề nào \| ...`, `scheduleOk: true` with `date` like `9 thg 1, 2027`, `time` like `19:00`, `button` "Lên lịch"; details that did not take (title, description, playlist, not for kids, altered content "No") throw |
| `youtube-3-save.js` | `ok: true`, `date` and `time` as asked, `visibility` "Đã lên lịch", `playlist` as asked, and the `id` |

`youtube-2-fill.js` saves nothing. It may wait four minutes for the upload; when it throws, fix what it names and run
it again: a second run that finds the dialog on its last step sets only the schedule and says the details were filled
by an earlier run. `youtube-3-save.js` refuses to press unless step 2 filled and read back the details for this title
and the form holds the asked date and time. It answers "altered or synthetic content" with No, which the user allowed for paper-cut videos;
for another kind of video ask first. An empty `checks`, or one naming a problem, goes to the user before step 3.

When the content checks are still running, `youtube-3-save.js` presses "Đã hiểu" on Studio's notice, without which nothing
is scheduled, and returns `checksPending: true`: read the copyright result on the video's page a few minutes later. Before
it knew that notice it ended in a `beforeunload` modal; the fix worked on a real upload on 2026-12-25.

When `youtube-3-save.js` returns `ok: false`, add its `id` to the job and run `youtube-reschedule.js`: it sets the date
and time on the saved video and reads them back (`ok`, `before`, `after`). The same script moves a scheduled video.

## Facebook reel (Meta Business Suite)

| Call | A good result |
|---|---|
| set the job on the composer (`code`) | a URL with `reels_composer` and `asset_id` |
| `facebook-1-open.js` | "file chooser open, posting to Truyện Giấy"; a wrong page throws: tell the user |
| `browser_file_upload` with `paths: [<the mp4>]` | |
| `facebook-2-fill.js` | `timeOk: true`, `date` like `01/09/2027` or `Jan 9, 2027`, `time` like `07 00 PM`, `zone` `Asia/Jakarta`; a wrong date throws |
| `facebook-3-save.js` | `ok: true`, `confirmation` "Reel scheduled ... on Jan 9, 2027", `planner` like `Sat 9: 7:00 PM`, `matches: 1` |

`facebook-3-save.js` refuses to press unless the form holds the asked date and time, and refuses a second press for
the same job in the same tab. The planner shows times without titles, so `matches: 2` means the slot already held a post or the reel went in twice: look in Business Suite.

To check a reel scheduled earlier, set a job of `date`, `time` and `check: true` on
`https://business.facebook.com/latest/content_calendar?asset_id=<id>` and run `facebook-3-save.js`: with `check` it
presses nothing and only reads the planner.

## After

Write the outcome into the story's section of its `kenh/dang/` file, in the form the file already uses, for example
`Scheduled 2026-12-23 for 29/12 12:00: YouTube shorts/<id>, Facebook reel.`; when one site failed, say which. Tell the
user what was read back and from where, and what nobody checked (the video as it plays on either site). Committing the
note needs the user's yes like any commit.

## When a step fails

- **Never run a save step twice without looking.** After a timeout, an error or no result from `youtube-3-save.js`,
  treat the video as possibly saved: run `youtube-find.js` (read-only: every row with the job's title, with its id,
  its visibility and its date). One row reading "Đã lên lịch": add the `id` and run `youtube-reschedule.js` as the
  read-back. A row that is not scheduled: look at the upload dialog before pressing again. Two rows: stop and tell
  the user.
  For Facebook the look is `facebook-3-save.js` with `check: true`.
- A script that throws before its save press saved nothing. Read the message and the page, fix the script file and run
  the step again; say in the report which line changed. A fix made only in an inline call is lost to the next session.
- A selector that finds nothing usually means the site changed. The selectors were read on 2026-12-23.
- A call that ends with a `beforeunload` modal: the composer was left with something in it, and that call saved
  nothing. Accept it with `browser_handle_dialog` only when you mean to drop what the composer holds.

## Why the scripts do odd things

| What a hidden tab does | What the scripts do |
|---|---|
| Every Studio dialog opens with `display: none` | set `style.display = 'flex'` on each `tp-yt-paper-dialog` after opening one |
| Lists inside a dialog (playlists, calendar, times) render empty | send `iron-resize` and call `notifyResize()` on each `tp-yt-iron-list` |
| Playwright's `click()` waits for visibility and times out | click with `evaluate(() => element.click())` |
| A time typed into Studio's field shows there and is not saved | pick the time from the list the field opens |
| Typing into Facebook's date field does nothing | open its calendar with a click and press the day's button |
| Facebook's caption box never loses focus, so the composer saves the reel with no caption though the box shows it (the reels made 22 to 26 December 2026) | call the box's own blur handler, then leave the step and come back: only a caption still there will be saved |
| Key presses do not reach Facebook's time fields | dispatch `ArrowUp`/`ArrowDown` key events on each field, minutes first, then hours, then AM/PM, since a wrap carries over |
| Facebook's scheduled-posts list loads eight rows and its search finds no reel that is still processing | read the planner (`content_calendar`) by the day's column |
| A click that opens a file chooser leaves a modal that blocks the next call | end the call there and answer with `browser_file_upload` |

## Not covered

- Run as files on 2026-12-23, all without uploading: `youtube-1-open.js` and `facebook-1-open.js` (up to the file
  chooser, then cancelled; a wrong channel or page name threw), `youtube-find.js`, `youtube-reschedule.js` (on a video
  already at the asked date and time, so neither its calendar click nor its save ran) and `facebook-3-save.js` with
  `check: true` (a scheduled slot gave `matches: 1`, a time that was not scheduled gave `ok: false`). The two fill steps and the two save presses are the
  calls that worked by hand that day, put into files with guards added and not yet run as files, because that takes a
  real upload: on the first one, read each result closely and expect to fix a line.
- A reel scheduled for a month the composer's calendar does not show: `facebook-2-fill.js` looks for a next-month button
  by a guessed label and throws when the day is not offered.
- Switching the channel in Studio or the page in Business Suite, Studio in English, a custom thumbnail, a subtitle
  track (`<folder>.vi.srt`), a wide long video's end screen, TikTok.
- The pinned comment of Vô Đối: it can be written only once the video is public.
