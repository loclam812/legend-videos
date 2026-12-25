// Step 2 of 3 in the reel composer, after the file was handed to the chooser. Writes the caption, goes to the share
// step and sets the schedule. It publishes nothing: read what it returns, then run step 3.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  const pause = (ms) => page.waitForTimeout(ms);
  const body = () => page.evaluate(() => document.body.innerText.replace(/\n+/g, ' | '));
  const press = (label) => page.evaluate((l) => { const all = [...document.querySelectorAll('[role=button]')].filter((e) => e.textContent.trim() === l && e.getAttribute('aria-disabled') !== 'true'); if (all.length) all[all.length - 1].click(); return all.length; }, label);

  const caption = job.fbCaption.trim();
  let written = 'written and read back by an earlier run of this step';
  const box = page.locator('div[role=textbox][contenteditable=true]').first();
  // a second run after a later throw finds the composer past its first step, with the upload and the caption off the page
  if (await box.count()) {
    let uploaded = false;
    for (let i = 0; i < 100 && !uploaded; i++) { uploaded = /\| 100% \|/.test(await body()); if (!uploaded) await pause(2000); }
    if (!uploaded) throw new Error('the upload has not reached 100%: run this step again');

    const already = (await box.evaluate((e) => e.innerText)).trim();
    if (already && already !== caption) throw new Error(`the description already holds other text: "${already.slice(0, 60)}"`);
    if (!already) {
      await box.focus();
      // key presses do not reach a hidden tab, inserted text does; the trailing space closes the hashtag list
      await page.keyboard.insertText(`${caption} `);
      await pause(1500);
    }
    written = (await box.evaluate((e) => e.innerText)).trim();
    if (written !== caption) throw new Error(`the description reads "${written.slice(0, 80)}"`);
    // the composer takes the caption over only when the box loses focus, which never happens in a hidden tab: the box
    // showed it and the reels of 22 to 26 December 2026 were saved without one. So the box's own blur handler is called,
    // and the caption counts only when it is still there after leaving this step and coming back.
    const handed = await page.evaluate(() => {
      const e = document.querySelector('div[role=textbox][contenteditable=true]');
      for (let f = e[Object.keys(e).find((k) => k.startsWith('__reactFiber'))]; f; f = f.return) {
        for (const x of [f, f.alternate]) {
          const p = x && x.memoizedProps;
          if (p && p.editorState && p.mentionsSource && p.onBlur && p.editorState.getCurrentContent().getPlainText().trim() === e.innerText.trim()) { p.onBlur(); return true; }
        }
      }
      return false;
    });
    if (!handed) throw new Error('found no blur handler on the description box: the reel would be saved without its caption');
    await pause(1500);
    await press('Next'); await pause(3500);
    if (await box.count()) throw new Error('the composer did not leave its first step');
    await press('Back'); await pause(3500);
    const kept = (await box.evaluate((e) => e.innerText)).trim();
    if (kept !== caption) throw new Error(`the composer kept "${kept.slice(0, 60)}" as the caption: the reel would be saved without it`);
    await page.evaluate((text) => sessionStorage.setItem('dang-captioned', text), caption);
  } else if ((await page.evaluate(() => sessionStorage.getItem('dang-captioned'))) !== caption) {
    throw new Error('the composer is past its first step and this job\'s caption was never written: look at the composer');
  }

  for (let i = 0; i < 2 && !/Scheduling options/.test(await body()); i++) { await press('Next'); await pause(3500); }
  if (!/Scheduling options/.test(await body())) throw new Error('the share step did not open');
  if (!(await page.evaluate(() => !!document.querySelector('input[placeholder="mm/dd/yyyy"]')))) {
    await page.evaluate(() => { const all = [...document.querySelectorAll('[role=button], [role=radio], label, div')].filter((e) => e.children.length <= 3 && e.textContent.trim() === 'Schedule'); (all.find((e) => e.getAttribute('role')) || all[all.length - 1]).click(); });
    await pause(2500);
  }

  const [year, month, day] = job.date.split('-').map(Number);
  const wanted = `${day} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month - 1]} ${year}`;
  // the date field takes no typing: its calendar opens on a click and the day is one of its buttons
  await page.evaluate(() => { const d = document.querySelector('input[placeholder="mm/dd/yyyy"]'); d.scrollIntoView({ block: 'center' }); d.focus(); d.click(); });
  await pause(1500);
  let dayPicked = false;
  for (let i = 0; i < 13 && !dayPicked; i++) {
    dayPicked = await page.evaluate((label) => { const b = [...document.querySelectorAll('[role=grid] [role=button]')].find((e) => (e.getAttribute('aria-label') || '').endsWith(`, ${label}`)); if (b) b.click(); return !!b; }, wanted);
    if (!dayPicked) {
      const moved = await page.evaluate(() => { const b = [...document.querySelectorAll('[role=button]')].find((e) => /next month/i.test(`${e.getAttribute('aria-label') || ''} ${e.textContent}`)); if (b) b.click(); return !!b; });
      if (!moved) throw new Error(`the calendar shows no "${wanted}" and no next-month button`);
      await pause(800);
    }
  }
  if (!dayPicked) throw new Error(`the calendar offers no "${wanted}"`);
  await pause(1200);

  const [hour, minute] = job.time.split(':').map(Number);
  const set = await page.evaluate(async ([h12, min, half]) => {
    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    // only events sent straight to the field move it; minutes and hours wrap and carry into the next field, so the order is minutes, hours, AM/PM
    const key = (el, k) => { for (const type of ['keydown', 'keyup']) el.dispatchEvent(new KeyboardEvent(type, { key: k, code: k, keyCode: k === 'ArrowUp' ? 38 : 40, which: k === 'ArrowUp' ? 38 : 40, bubbles: true, cancelable: true })); };
    const field = (name) => document.querySelector(`input[aria-label="${name}"]`);
    const value = (el) => el.getAttribute('aria-valuetext') || el.getAttribute('aria-valuenow');
    const turn = async (name, want, k) => { const el = field(name); el.focus(); for (let i = 0; i < 70 && String(value(el)).toUpperCase() !== String(want); i++) { key(el, k); await wait(120); } el.blur(); return value(el); };
    return [await turn('minutes', min, 'ArrowDown'), await turn('hours', h12, 'ArrowUp'), await turn('meridiem', half, 'ArrowUp')];
  }, [hour % 12 || 12, minute, hour < 12 ? 'AM' : 'PM']);
  await pause(800);

  const text = await body();
  const shown = (text.match(/Time input[^A-Za-z0-9]*(\d{1,2}) \| : \| (\d{2}) \| (AM|PM) \| ([^|]+)/) || []).slice(1);
  const date = await page.evaluate(() => document.querySelector('input[placeholder="mm/dd/yyyy"]').value);
  const want = [String(hour % 12 || 12).padStart(2, '0'), String(minute).padStart(2, '0'), hour < 12 ? 'AM' : 'PM'];
  // the field reads 12/29/2026 right after the pick and Dec 29, 2026 later
  const got = new Date(date);
  if (got.getFullYear() !== year || got.getMonth() + 1 !== month || got.getDate() !== day) throw new Error(`the date field reads "${date}", the job says ${job.date}: do not run the save step`);
  return JSON.stringify({ description: written.slice(0, 60), date, time: shown.slice(0, 3).join(' '), zone: (shown[3] || '').trim(), set, asked: `${job.date} ${job.time}`, timeOk: shown.slice(0, 3).join(' ') === want.join(' ') });
}
