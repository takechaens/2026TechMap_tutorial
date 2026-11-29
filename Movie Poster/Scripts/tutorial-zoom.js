(() => {
  'use strict';
  if (document.getElementById('tutorial-image-zoom')) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'tutorial-image-zoom';
  dialog.setAttribute('aria-labelledby', 'tutorial-zoom-title');
  dialog.innerHTML = `<div class="tutorial-zoom-toolbar">
    <h2 id="tutorial-zoom-title">프리뷰 확대 보기</h2>
    <button type="button" class="tutorial-zoom-scale" aria-pressed="false">더 크게</button>
    <button type="button" class="tutorial-zoom-close" aria-label="확대 보기 닫기">닫기 ✕</button>
  </div><div class="tutorial-zoom-viewport"><img alt=""></div>
  <p class="tutorial-zoom-caption"></p>`;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('.tutorial-zoom-caption');
  const scale = dialog.querySelector('.tutorial-zoom-scale');
  const close = dialog.querySelector('.tutorial-zoom-close');
  let returnFocus = null;
  let oldOverflow = '';
  let returnScroll = {x: 0, y: 0};
  const resetScale = () => {
    dialog.classList.remove('tutorial-zoom-enlarged');
    scale.setAttribute('aria-pressed', 'false');
    scale.textContent = '더 크게';
  };
  function open(source, trigger) {
    if (!source || dialog.open) return;
    returnFocus = trigger;
    returnScroll = {x: window.scrollX, y: window.scrollY};
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    caption.textContent = source.alt;
    resetScale();
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.removeAttribute('aria-hidden');
    dialog.showModal();
    close.focus({preventScroll: true});
  }
  // Handle Escape before DocC's own preview-modal keyboard handler.
  window.addEventListener('keydown', event => {
    if (!dialog.open || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    dialog.close();
  }, true);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = oldOverflow;
    image.removeAttribute('src');
    if (returnFocus?.isConnected) returnFocus.focus({preventScroll: true});
    requestAnimationFrame(() => window.scrollTo(returnScroll.x, returnScroll.y));
  });
  scale.addEventListener('click', () => {
    const enlarged = dialog.classList.toggle('tutorial-zoom-enlarged');
    scale.setAttribute('aria-pressed', String(enlarged));
    scale.textContent = enlarged ? '화면에 맞추기' : '더 크게';
  });
  function enhance() {
    document.querySelectorAll('.asset.preview, .runtime-preview-asset .asset').forEach(asset => {
      const source = asset.querySelector('img');
      if (!source) return;
      let button = asset.querySelector('.tutorial-preview-zoom');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'tutorial-preview-zoom';
        button.textContent = '확대 보기 ↗';
        button.addEventListener('click', event => {
          event.stopPropagation();
          open(asset.querySelector('img'), button);
        });
        asset.append(button);
      }
      button.setAttribute('aria-label', `${source.alt || '프리뷰 그림'} 크게 보기`);
      source.classList.add('tutorial-zoomable');
      source.title = '클릭하면 크게 볼 수 있습니다';
    });
  }
  document.addEventListener('click', event => {
    const source = event.target.closest?.('.asset.preview img, .runtime-preview-asset img');
    if (!source) return;
    event.preventDefault();
    event.stopPropagation();
    open(source, source.closest('.asset').querySelector('.tutorial-preview-zoom'));
  }, true);
  // DocC replaces preview assets as the active tutorial step changes.
  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {scheduled = false; enhance();});
  }).observe(document.getElementById('app') || document.body, {childList: true, subtree: true});
  enhance();
})();
