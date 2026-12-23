// Read-only. Lists every video in Studio's content lists whose title is the job's: the look to take after a save step
// whose outcome is unclear, before anything is pressed again. Two rows mean the video is there twice.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  await page.goto('https://studio.youtube.com/', { waitUntil: 'commit', timeout: 20000 });
  await page.locator('#entity-name').waitFor({ state: 'attached', timeout: 30000 });
  const channel = await page.evaluate(() => document.querySelector('#entity-name').textContent.trim());
  const channelId = (page.url().match(/channel\/([^/?]+)/) || [])[1];
  if (!channelId) throw new Error(`no channel id in ${page.url()}`);
  const rows = [];
  for (const list of ['short', 'upload']) {
    await page.goto(`https://studio.youtube.com/channel/${channelId}/videos/${list}`, { waitUntil: 'commit', timeout: 20000 });
    await page.locator('ytcp-video-row').first().waitFor({ state: 'attached', timeout: 25000 }).catch(() => {});
    await page.waitForTimeout(3000);
    const found = await page.evaluate((title) => [...document.querySelectorAll('ytcp-video-row')].filter((r) => ((r.querySelector('#video-title') || {}).textContent || '').trim() === title).map((r) => ({
      id: (((r.querySelector('a#video-title') || r.querySelector('a#thumbnail-anchor') || { getAttribute: () => '' }).getAttribute('href') || '').match(/video\/([^/]+)/) || [])[1],
      visibility: ((r.querySelector('.tablecell-visibility') || {}).innerText || '').replace(/\n+/g, ' ').trim(),
      date: ((r.querySelector('.tablecell-date') || {}).innerText || '').replace(/\n+/g, ' ').trim(),
    })), job.title);
    rows.push(...found.map((row) => ({ list, ...row })));
  }
  return JSON.stringify({ channel, title: job.title, rows });
}
