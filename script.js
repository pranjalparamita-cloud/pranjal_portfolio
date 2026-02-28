document.addEventListener('DOMContentLoaded', () => {
    const enterBtn = document.getElementById('enter-btn');
    const coverPage = document.getElementById('cover-page');
    const mainContent = document.getElementById('main-content');
    const rainContainer = document.querySelector('.data-rain-container');

    // 1. GENERATE MOVING DATA BACKGROUND
    function createRain() {
        const drop = document.createElement('div');
        drop.classList.add('data-drop');
        drop.innerText = Math.random() > 0.5 ? '1' : '0';
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.animationDuration = Math.random() * 3 + 2 + 's';
        drop.style.fontSize = Math.random() * 10 + 10 + 'px';

        rainContainer.appendChild(drop);

        setTimeout(() => {
            drop.remove();
        }, 5000);
    }

    setInterval(createRain, 50);

    // 2. HANDLE CLICK HERE BUTTON
    enterBtn.addEventListener('click', () => {
        coverPage.style.transform = 'translateY(-100%)';
        mainContent.classList.remove('hidden');
        
        // Stop rain after transition
        setTimeout(() => {
            coverPage.style.display = 'none';
        }, 1000);
    });
});