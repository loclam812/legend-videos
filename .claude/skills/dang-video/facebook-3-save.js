// Step 3 of 3 in the reel composer. Presses the schedule button, waits for Facebook's confirmation and reads the
// planner's column of that day, where every scheduled post shows its time. (The scheduled-posts list is no use for this:
// it loads eight rows in a hidden tab and its search finds nothing while the reel is processing.)
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  const pause = (ms) => page.waitForTimeout(ms);
  const asset = new URL(page.url()).searchParams.get('asset_id');
  if (!asset) throw new Error('no asset_id in the tab URL: open the composer, or the planner with the page\'s asset_id, first');
  const [year, month, day] = job.date.split('-').map(Number);
  const [hour, minute] = job.time.split(':').map(Number);
  const half = hour < 12 ? 'AM' : 'PM';
  let confirmation = 'not pressed: the job has check set, so this only reads the planner';
  if (!job.check) {
    const form = await page.evaluate(() => ({ date: (document.querySelector('input[placeholder="mm/dd/yyyy"]') || {}).value || '', time: (document.body.innerText.replace(/\n+/g, ' | ').match(/Time input[^A-Za-z0-9]*(\d{1,2}) \| : \| (\d{2}) \| (AM|PM)/) || []).slice(1).join(' ') }));
    const held = new Date(form.date);
    const asked = `${String(hour % 12 || 12).padStart(2, '0')} ${String(minute).padStart(2, '0')} ${half}`;
    if (held.getFullYear() !== year || held.getMonth() + 1 !== month || held.getDate() !== day || form.time !== asked) throw new Error(`the form holds "${form.date}" "${form.time}", the job says ${job.date} ${job.time}: nothing was saved`);
    const done = await page.evaluate((key) => sessionStorage.getItem('dang-pressed') === key || [...document.querySelectorAll('[role=dialog], [role=alert]')].some((e) => /Reel scheduled/.test(e.innerText)), `${job.date} ${job.time} ${job.fbCaption}`);
    // the composer keeps its form after a save, so the form check above cannot stop a second press
    if (done) throw new Error('schedule was already pressed for this job in this tab: read the planner with check: true instead');
    await page.evaluate((key) => sessionStorage.setItem('dang-pressed', key), `${job.date} ${job.time} ${job.fbCaption}`);
    const pressed = await page.evaluate(() => { const all = [...document.querySelectorAll('[role=button]')].filter((e) => e.textContent.trim() === 'Schedule' && e.getAttribute('aria-disabled') !== 'true'); if (all.length > 1) all[all.length - 1].click(); return all.length; });
    if (pressed < 2) { await page.evaluate(() => sessionStorage.removeItem('dang-pressed')); throw new Error('no schedule button under the form: nothing was saved'); }
    confirmation = '';
    for (let i = 0; i < 30 && !confirmation; i++) { await pause(2000); confirmation = await page.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog], [role=alert]')].find((e) => /Reel scheduled/.test(e.innerText)); return d ? d.innerText.replace(/\n+/g, ' ').trim() : ''; }); }
    if (!confirmation) throw new Error('Facebook showed no "Reel scheduled" within a minute: look at the composer before trying again');
    await page.evaluate(() => { const b = [...document.querySelectorAll('[role=dialog] [role=button]')].find((e) => e.textContent.trim() === 'Done'); if (b) b.click(); });
    await pause(2000);
  }

  const column = `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(year, month - 1, day).getDay()]} ${day}`;
  await page.goto(`https://business.facebook.com/latest/content_calendar?asset_id=${asset}`, { waitUntil: 'commit', timeout: 25000 });
  await pause(12000);
  const want = `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${half}`;
  let times = null, slow = 0;
  for (let i = 0; i < 12; i++) {
    times = await page.evaluate((name) => {
      // Facebook puts a narrow no-break space between the time and AM/PM
      const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
      const head = [...document.querySelectorAll('*')].find((e) => (e.innerText || '').replace(/\n+/g, ' ').trim() === name);
      if (!head) return null;
      const { left, right } = head.getBoundingClientRect();
      return [...document.querySelectorAll('*')].filter((e) => /^\d{1,2}:\d{2}\s?(AM|PM)$/.test(own(e))).filter((e) => { const x = e.getBoundingClientRect().x; return x >= left && x < right; }).map((e) => own(e).replace(/\s+/g, ' '));
    }, column);
    if (times && times.includes(want)) break;
    // a column that is there with no such time may only be slow to fill
    if (times) { if (slow++ > 2) break; await pause(4000); continue; }
    const moved = await page.evaluate(() => { const leaf = [...document.querySelectorAll('*')].find((e) => e.children.length === 0 && e.textContent.trim() === 'Next'); let b = leaf; while (b && b.getAttribute('role') !== 'button') b = b.parentElement; if (b) b.click(); return !!b; });
    if (!moved) break;
    await pause(6000);
  }
  const matches = (times || []).filter((time) => time === want).length;
  const dated = job.check || confirmation.includes(`${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month - 1]} ${day}, ${year}`);
  return JSON.stringify({ confirmation, asked: `${job.date} ${job.time}`, planner: times ? `${column}: ${times.join(', ')}` : `the planner never reached ${column}`, matches, ok: matches > 0 && dated });
}
