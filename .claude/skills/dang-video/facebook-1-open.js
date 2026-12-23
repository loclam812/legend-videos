// Step 1 of 3 in Meta Business Suite's reel composer. Checks which page the reel goes to and presses "Add video". The
// call ends with a file chooser open: answer it with browser_file_upload.
async (page) => {
  const job = JSON.parse(await page.evaluate(() => sessionStorage.getItem('dang')) || 'null');
  if (!job) throw new Error('no job: set sessionStorage "dang" on this tab first');
  const text = await page.evaluate(() => document.body.innerText.replace(/\n+/g, ' | '));
  const postTo = (text.match(/Post to[\s\S]*?\| Media/) || [''])[0];
  if (!postTo.includes(`| ${job.fbPage} |`)) throw new Error(`the composer posts to "${postTo}", the job says "${job.fbPage}"`);
  const pressed = await page.evaluate(() => { const b = [...document.querySelectorAll('[role=button]')].find((e) => e.textContent.trim() === 'Add video'); if (b) b.click(); return !!b; });
  if (!pressed) throw new Error('no "Add video" button');
  return `file chooser open, posting to ${job.fbPage}`;
}
