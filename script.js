const shareBtn = document.querySelector('.share-button');
const sharePanel = document.getElementById('share-panel');

shareBtn.addEventListener('click', () => {
    const isOpen = shareBtn.getAttribute('aria-expanded') === 'true';
    shareBtn.setAttribute('aria-expanded', String(!isOpen));
    sharePanel.hidden = isOpen;
})