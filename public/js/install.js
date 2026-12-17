const installButton = document.querySelector('#install');
const standalone = matchMedia('(display-mode: standalone)');
let installPrompt;
installButton.hidden = standalone.matches || !!navigator.standalone;
const isAndroid = /\bAndroid\b/i.test(navigator.userAgent);
function updateAndroidAppLayout() {
  document.documentElement.classList.toggle('android-app', isAndroid && standalone.matches);
}
updateAndroidAppLayout();
if (isAndroid) standalone.addEventListener('change', updateAndroidAppLayout);
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});
installButton.onclick = async () => {
  if (!installPrompt) return document.querySelector('#guide').showModal();
  const prompt = installPrompt;
  installPrompt = null;
  try { await prompt.prompt(); }
  catch { document.querySelector('#guide').showModal(); }
};
window.addEventListener('appinstalled', () => { installButton.hidden = true; });
if ('serviceWorker' in navigator && window.isSecureContext) {
  const status = document.querySelector('#offline');
  navigator.serviceWorker.register('/sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => { status.textContent = '오프라인 학습 준비 완료 · 처음 듣는 발음에는 인터넷 연결이 필요해요.'; })
    .catch(() => { status.textContent = '오프라인 저장에 실패했어요. 연결을 확인하고 새로고침해 주세요.'; });
}
