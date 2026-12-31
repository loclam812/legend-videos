// Step 2 of 3 on YouTube Studio, after the file was handed to the chooser. Fills the upload dialog from the job and
// stops on the visibility step with the schedule set. It saves nothing: read what it returns, then run step 3.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  const show = () => page.evaluate(() => document.querySelectorAll('tp-yt-paper-dialog').forEach((d) => { d.style.display = 'flex'; }));
  // lists inside a dialog (playlists, calendar, times) stay empty in a hidden tab until they are told to measure again
  const wake = () => page.evaluate(() => { document.querySelectorAll('tp-yt-iron-list, ytcp-checkbox-group').forEach((l) => { l.dispatchEvent(new CustomEvent('iron-resize')); if (l.notifyResize) l.notifyResize(); if (l._render) l._render(); }); window.dispatchEvent(new Event('resize')); });
  const pause = (ms) => page.waitForTimeout(ms);

  const [year, month, day] = job.date.split('-').map(Number);
  // the trigger reads "29 thg 12, 2026"; numbers are compared so that padding or another month word cannot matter
  const sameDay = (text) => { const n = (String(text).match(/\d+/g) || []).map(Number); return n[0] === day && n[1] === month && n[2] === year; };
  let label = '', checks = '', details = null;
  const shown = (selector) => page.evaluate((s) => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0; }, selector);
  // a second run after a throw in the schedule part finds the dialog on its last step, with the details off the page
  let onDetails = false, onLastStep = false;
  for (let i = 0; i < 15 && !onDetails && !onLastStep; i++) {
    await show();
    onDetails = await shown('#title-textarea #textbox');
    onLastStep = !onDetails && await shown('#second-container-expand-button');
    if (!onDetails && !onLastStep) await pause(2000);
  }
  if (!onDetails && !onLastStep) throw new Error('the upload dialog shows neither its details nor its last step: look at the page');
  if (onLastStep && (await page.evaluate(() => sessionStorage.getItem('dang-filled'))) !== job.title) throw new Error('the dialog is on its last step and this job was never filled in: look at the dialog');
  if (onDetails) {
    await page.evaluate(() => sessionStorage.removeItem('dang-filled'));
    for (let i = 0; i < 120; i++) {
      label = await page.evaluate(() => (document.querySelector('ytcp-video-upload-progress .progress-label') || {}).textContent || '');
      if (/hoàn tất|xử lý|kiểm tra xong|complete|processing/i.test(label)) break;
      await pause(2000);
    }
    if (!/hoàn tất|xử lý|kiểm tra xong|complete|processing/i.test(label)) throw new Error(`the upload is not through ("${label.trim()}"): run this step again`);

    await page.locator('#title-textarea #textbox').fill(job.title, { force: true });
    await pause(500);
    await page.locator('#description-textarea #textbox').fill(job.description, { force: true });
    await pause(500);
    await page.evaluate(() => document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').click());

    if (job.playlist) {
      await page.evaluate(() => document.querySelector('ytcp-video-metadata-playlists ytcp-dropdown-trigger').click());
      await pause(1500); await show(); await wake(); await pause(1500);
      const picked = await page.evaluate((name) => {
        const dialog = document.querySelector('ytcp-playlist-dialog');
        const leaf = [...dialog.querySelectorAll('*')].find((e) => e.children.length === 0 && e.textContent.trim() === name);
        if (!leaf) return false;
        let row = leaf; while (!row.querySelector('ytcp-checkbox-lit')) row = row.parentElement;
        const box = row.querySelector('ytcp-checkbox-lit');
        if (box.getAttribute('aria-checked') !== 'true') box.click();
        return true;
      }, job.playlist);
      if (!picked) throw new Error(`no playlist named "${job.playlist}"`);
      await pause(500);
      await page.evaluate(() => [...document.querySelectorAll('ytcp-playlist-dialog ytcp-button')].find((b) => /^(Xong|Done)$/.test(b.textContent.trim())).click());
      await pause(800);
    }

    // the user's standing answer for paper-cut videos is "No"; the question sits under "show more"
    const alteredRadio = 'tp-yt-paper-radio-button[name="VIDEO_HAS_ALTERED_CONTENT_NO"]';
    if (!(await page.evaluate((s) => !!document.querySelector(s), alteredRadio))) { await page.evaluate(() => document.querySelector('ytcp-uploads-dialog #toggle-button').click()); await pause(1500); }
    await page.evaluate((s) => document.querySelector(s).click(), alteredRadio);
    await pause(500);

    details = await page.evaluate((s) => ({
      title: document.querySelector('#title-textarea #textbox').textContent,
      description: document.querySelector('#description-textarea #textbox').innerText.trim(),
      playlist: document.querySelector('ytcp-video-metadata-playlists ytcp-dropdown-trigger').innerText.trim(),
      notForKids: document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').getAttribute('aria-checked') === 'true',
      alteredNo: document.querySelector(s).getAttribute('aria-checked') === 'true',
    }), alteredRadio);
    // Studio's textbox gives back one line break more than it was given at a blank line
    const flat = (text) => text.trim().replace(/\n+/g, '\n');
    details.titleOk = details.title === job.title;
    details.descriptionOk = flat(details.description) === flat(job.description);
    details.playlistOk = !job.playlist || details.playlist === job.playlist;
    if (!(details.titleOk && details.descriptionOk && details.playlistOk && details.notForKids && details.alteredNo)) throw new Error(`the details did not take: ${JSON.stringify({ ...details, description: details.description.slice(0, 80) })}`);
    // the save step presses only for a job whose details this step has filled and read back
    await page.evaluate((title) => sessionStorage.setItem('dang-filled', title), job.title);

    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => document.querySelector('ytcp-uploads-dialog #next-button').click()); await pause(2500); await show();
      // only the step on show is in the page, so the copyright line has to be read while the checks step is up
      if (i === 1) checks = await page.evaluate(() => (document.querySelector('ytcp-uploads-dialog').innerText.match(/(Bản quyền|Copyright)[\s\S]{0,60}/) || [''])[0].replace(/\n+/g, ' | '));
    }
  }

  if (!(await shown('ytcp-datetime-picker #datepicker-trigger'))) {
    await page.evaluate(() => document.querySelector('#second-container-expand-button').click());
    await pause(1200);
  }
  await page.evaluate(() => document.querySelector('ytcp-datetime-picker #datepicker-trigger').click());
  await pause(1500); await show(); await wake(); await pause(1500);
  const dayPicked = await page.evaluate(([y, m, d]) => {
    // Studio in Vietnamese heads each month "thg 12 2026"
    const block = [...document.querySelectorAll('ytcp-date-picker .calendar-month')].find((b) => new RegExp(`thg ${m} ${y}`).test(b.textContent));
    const cell = block && [...block.querySelectorAll('span.calendar-day')].find((c) => c.textContent.trim() === String(d) && !/disabled|invisible/.test(c.className));
    if (cell) cell.click();
    return !!cell;
  }, [year, month, day]);
  if (!dayPicked) throw new Error(`the calendar offers no ${job.date}`);
  await pause(1000); await show();
  // the time must be picked from the list: text typed into the field shows there and is not saved (it stayed 00:00)
  await page.evaluate(() => { const input = document.querySelector('#time-of-day-container input'); input.focus(); input.click(); });
  await pause(1500); await show(); await wake(); await pause(1000);
  const timePicked = await page.evaluate((time) => { const item = [...document.querySelectorAll('tp-yt-paper-item')].find((e) => e.textContent.trim() === time); if (item) item.click(); return !!item; }, job.time);
  if (!timePicked) throw new Error(`the time list has no "${job.time}" (it offers every 15 minutes, written as 12:00)`);
  await pause(1000);

  const schedule = await page.evaluate(() => ({
    date: document.querySelector('ytcp-datetime-picker #datepicker-trigger').innerText.trim(),
    time: document.querySelector('#time-of-day-container input').value,
    button: document.querySelector('ytcp-uploads-dialog #done-button').textContent.trim(),
  }));
  const filled = details ? { upload: label.trim(), ...details, checks } : { details: 'filled and read back by an earlier run of this step' };
  return JSON.stringify({ detailsOk: true, ...filled, ...schedule, asked: `${job.date} ${job.time}`, scheduleOk: sameDay(schedule.date) && schedule.time === job.time && /^(Lên lịch|Schedule)$/.test(schedule.button) });
}
