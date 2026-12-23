// Step 1 of 3 on YouTube Studio. Checks the channel, opens the upload dialog and presses its file button. The call ends
// with a file chooser open: answer it with browser_file_upload.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  // the upload shortcut is on the dashboard only
  await page.goto('https://studio.youtube.com/', { waitUntil: 'commit', timeout: 20000 });
  await page.locator('#upload-icon').waitFor({ state: 'attached', timeout: 30000 });
  const channel = await page.evaluate(() => document.querySelector('#entity-name').textContent.trim());
  if (channel !== job.channel) throw new Error(`Studio is on "${channel}", the job says "${job.channel}": switch channel first`);
  await page.evaluate(() => document.querySelector('#upload-icon').click());
  await page.waitForTimeout(2000);
  // in a hidden tab every Studio dialog opens with display: none
  await page.evaluate(() => document.querySelectorAll('tp-yt-paper-dialog').forEach((d) => { d.style.display = 'flex'; }));
  await page.evaluate(() => document.querySelector('#select-files-button').click());
  return `file chooser open on ${channel}`;
}
