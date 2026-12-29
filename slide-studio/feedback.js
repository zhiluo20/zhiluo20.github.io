'use strict';

(() => {
  const composer = document.getElementById('compose');
  const message = document.getElementById('message');
  const mail = document.getElementById('make-email');
  const github = document.getElementById('copy-issue');
  const clear = document.getElementById('clear-message');
  const status = document.getElementById('feedback-status');
  const issue = document.getElementById('open-issue');
  const address = document.querySelector('[aria-labelledby="private"] a[href^="mailto:"]');
  const chinese = document.documentElement.lang === 'zh-Hans';
  let copying = false;
  let revision = 0;

  function report(zh, en) {
    status.textContent = chinese ? zh : en;
  }

  function refresh() {
    const empty = message.value.trim().length === 0;
    mail.disabled = empty || copying;
    github.disabled = empty || copying;
    clear.disabled = message.value.length === 0;
  }

  function reset() {
    revision += 1;
    message.value = '';
    status.textContent = '';
    refresh();
  }

  function selectText() {
    message.focus();
    message.select();
  }

  message.addEventListener('input', () => {
    revision += 1;
    status.textContent = '';
    refresh();
  });

  clear.addEventListener('click', () => {
    reset();
    message.focus();
  });

  mail.addEventListener('click', () => {
    if (!message.value.trim() || copying) return;
    const body = message.value.replace(/\r?\n/g, '\r\n');
    const recipient = address.getAttribute('href');
    const subject = encodeURIComponent(chinese ? 'Slide Studio 用户反馈' : 'Slide Studio feedback');
    let encoded;
    try {
      if (body.length <= 1500 && !body.includes('\0')) encoded = encodeURIComponent(body);
    } catch {
      encoded = undefined;
    }
    if (!encoded || encoded.length > 1500) {
      selectText();
      report('无法完整预填邮件，正文已选中。请复制全文，点击下方邮箱并粘贴。尚未发送。',
        'The full message won’t fit in an email link. Copy the selected text, open the address below and paste. Nothing has been sent.');
      return;
    }
    const link = document.createElement('a');
    link.href = recipient + '?subject=' + subject + '&body=' + encoded;
    link.rel = 'noreferrer';
    report('尚未发送。请到邮件应用检查正文并发送。如果没有打开，请复制正文并使用下方邮箱。',
      'Not sent. Review and send in your mail app. If it didn’t open, copy your message and use the address below.');
    link.click();
  });

  github.addEventListener('click', async () => {
    if (!message.value.trim() || copying) return;
    const current = revision;
    copying = true;
    refresh();
    try {
      await navigator.clipboard.writeText(message.value);
    } catch {
      if (revision !== current) return;
      selectText();
      report('复制失败，正文已选中。请手动复制，再点下方「新建公开 Issue」。尚未提交。',
        'Copy failed. Copy the selected text manually, then choose “Open a public issue” below. Not submitted.');
      return;
    } finally {
      copying = false;
      refresh();
    }
    if (revision !== current) return;
    report('已复制，尚未提交。请在 GitHub 粘贴、检查并提交。如果没有打开，请点下方「新建公开 Issue」。',
      'Copied, not submitted. Paste, review and submit on GitHub. If it didn’t open, choose “Open a public issue” below.');
    issue.click();
  });

  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', reset);
  reset();
  composer.hidden = false;
})();
