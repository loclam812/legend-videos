// Sets the schedule of a video that is already in Studio and reads it back. For when step 3 returned ok: false, or a
// scheduled video has to move. The job needs `id`, `date` and `time`.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job || !job.id) throw new Error('no job with an id: set sessionStorage "dang" on this tab first');
  const show = () => page.evaluate(() => document.querySelectorAll('tp-yt-paper-dialog').forEach((d) => { d.style.display = 'flex'; }));
  const wake = () => page.evaluate(() => { document.querySelectorAll('tp-yt-iron-list, ytcp-checkbox-group').forEach((l) => { l.dispatchEvent(new CustomEvent('iron-resize')); if (l.notifyResize) l.notifyResize(); if (l._render) l._render(); }); window.dispatchEvent(new Event('resize')); });
  const pause = (ms) => page.waitForTimeout(ms);
  const open = async () => {
    await page.goto(`https://studio.youtube.com/video/${job.id}/edit`, { waitUntil: 'commit', timeout: 20000 });
    await page.locator('#title-textarea #textbox').waitFor({ state: 'attached', timeout: 25000 });
    await pause(3000);
    await page.evaluate(() => document.querySelector('ytcp-video-metadata-visibility #select-button').click());
    await pause(2000); await show(); await pause(800);
  };
  const read = () => page.evaluate(() => ({ date: document.querySelector('ytcp-datetime-picker #datepicker-trigger').innerText.trim(), time: document.querySelector('#time-of-day-container input').value }));

  await open();
  const before = await read();
  const [year, month, day] = job.date.split('-').map(Number);
  // the trigger reads "29 thg 12, 2026"; numbers are compared so that padding or another month word cannot matter
  const sameDay = (text) => { const n = (String(text).match(/\d+/g) || []).map(Number); return n[0] === day && n[1] === month && n[2] === year; };
  const dayPicked = sameDay(before.date) || await (async () => {
    await page.evaluate(() => document.querySelector('ytcp-datetime-picker #datepicker-trigger').click());
    await pause(1500); await show(); await wake(); await pause(1500);
    return page.evaluate(([y, m, d]) => {
      // Studio in Vietnamese heads each month "thg 12 2026"
      const block = [...document.querySelectorAll('ytcp-date-picker .calendar-month')].find((b) => new RegExp(`thg ${m} ${y}`).test(b.textContent));
      const cell = block && [...block.querySelectorAll('span.calendar-day')].find((c) => c.textContent.trim() === String(d) && !/disabled|invisible/.test(c.className));
      if (cell) cell.click();
      return !!cell;
    }, [year, month, day]);
  })();
  if (!dayPicked) throw new Error(`the calendar offers no ${job.date}`);
  await pause(1000); await show();
  await page.evaluate(() => { const input = document.querySelector('#time-of-day-container input'); input.focus(); input.click(); });
  await pause(1500); await show(); await wake(); await pause(1000);
  const timePicked = await page.evaluate((time) => { const item = [...document.querySelectorAll('tp-yt-paper-item')].find((e) => e.textContent.trim() === time); if (item) item.click(); return !!item; }, job.time);
  if (!timePicked) throw new Error(`the time list has no "${job.time}"`);
  await pause(1000);
  await page.evaluate(() => [...document.querySelectorAll('ytcp-video-visibility-edit-popup ytcp-button')].find((b) => /^(Xong|Done)$/.test(b.textContent.trim())).click());
  await pause(1500);
  const changed = await page.evaluate(() => { const save = document.querySelector('ytcp-button#save'); if (save.hasAttribute('disabled')) return false; save.click(); return true; });
  await pause(6000);

  await open();
  const after = await read();
  await page.evaluate(() => document.querySelector('ytcp-video-visibility-edit-popup #cancel-button').click());
  return JSON.stringify({ id: job.id, before, changed, after, asked: `${job.date} ${job.time}`, ok: sameDay(after.date) && after.time === job.time });
}
