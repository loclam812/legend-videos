// Step 3 of 3 on YouTube Studio. Presses the dialog's schedule button, finds the new video in the content list and
// reads its schedule back from its own page: the date and time returned here are what YouTube saved.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  const pause = (ms) => page.waitForTimeout(ms);
  const channelId = (page.url().match(/channel\/([^/?]+)/) || [])[1];
  if (!channelId) throw new Error(`no channel id in ${page.url()}`);
  if ((await page.evaluate(() => sessionStorage.getItem('dang-filled'))) !== job.title) throw new Error('youtube-2-fill.js has not filled and read back this job (detailsOk): nothing was saved');
  const [year, month, day] = job.date.split('-').map(Number);
  // the trigger reads "29 thg 12, 2026"; numbers are compared so that padding or another month word cannot matter
  const sameDay = (text) => { const n = (String(text).match(/\d+/g) || []).map(Number); return n[0] === day && n[1] === month && n[2] === year; };
  const form = await page.evaluate(() => { const b = document.querySelector('ytcp-uploads-dialog #done-button'); return { date: ((document.querySelector('ytcp-datetime-picker #datepicker-trigger') || {}).innerText || '').trim(), time: (document.querySelector('#time-of-day-container input') || {}).value, button: b ? b.textContent.trim() : '', disabled: !b || b.hasAttribute('disabled') }; });
  if (!sameDay(form.date) || form.time !== job.time || !/^(Lên lịch|Schedule)$/.test(form.button) || form.disabled) throw new Error(`the dialog holds "${form.date}" "${form.time}" under a button "${form.button}"${form.disabled ? ' that is disabled' : ''}, the job says ${job.date} ${job.time}: nothing was saved`);
  await page.evaluate(() => { sessionStorage.removeItem('dang-filled'); document.querySelector('ytcp-uploads-dialog #done-button').click(); });
  await pause(6000);
  // while Studio is still checking the content it asks for "Đã hiểu", and nothing is scheduled until that is pressed
  const noticed = await page.evaluate(() => { const b = [...document.querySelectorAll('ytcp-prechecks-warning-dialog ytcp-button')].find((x) => /^(Đã hiểu|Got it)$/.test(x.textContent.trim())); if (b) b.click(); return !!b; });
  if (noticed) await pause(8000);

  let id = null, found = '';
  for (const list of ['short', 'upload']) {
    await page.goto(`https://studio.youtube.com/channel/${channelId}/videos/${list}`, { waitUntil: 'commit', timeout: 20000 });
    await page.locator('ytcp-video-row').first().waitFor({ state: 'attached', timeout: 25000 }).catch(() => {});
    await pause(3000);
    // a recut keeps the title of the video it replaces, so the job names the old id in `replaces`
    id = await page.evaluate(([title, old]) => [...document.querySelectorAll('ytcp-video-row')].filter((r) => ((r.querySelector('#video-title') || {}).textContent || '').trim() === title).map((row) => (((row.querySelector('a#video-title') || row.querySelector('a#thumbnail-anchor') || { getAttribute: () => '' }).getAttribute('href') || '').match(/video\/([^/]+)/) || [])[1]).find((x) => x && x !== old) || null, [job.title, job.replaces]);
    if (id) { found = list; break; }
  }
  if (!id) throw new Error(`"${job.title}" is in neither content list`);

  await page.goto(`https://studio.youtube.com/video/${id}/edit`, { waitUntil: 'commit', timeout: 20000 });
  await page.locator('#title-textarea #textbox').waitFor({ state: 'attached', timeout: 25000 });
  await pause(3000);
  await page.evaluate(() => document.querySelector('ytcp-video-metadata-visibility #select-button').click());
  await pause(2000);
  await page.evaluate(() => document.querySelectorAll('tp-yt-paper-dialog').forEach((d) => { d.style.display = 'flex'; }));
  await pause(800);
  const saved = await page.evaluate(() => ({
    date: (document.querySelector('ytcp-datetime-picker #datepicker-trigger') || {}).innerText,
    time: (document.querySelector('#time-of-day-container input') || {}).value,
    playlist: ((document.querySelector('ytcp-video-metadata-playlists') || {}).innerText || '').trim(),
    visibility: ((document.querySelector('ytcp-video-metadata-visibility #visibility-text') || {}).innerText || '').trim(),
  }));
  await page.evaluate(() => document.querySelector('ytcp-video-visibility-edit-popup #cancel-button').click());
  const dateOk = sameDay(saved.date);
  return JSON.stringify({ id, link: found === 'short' ? `https://youtube.com/shorts/${id}` : `https://youtu.be/${id}`, ...saved, asked: `${job.date} ${job.time}`, checksPending: noticed, ok: dateOk && saved.time === job.time });
}
