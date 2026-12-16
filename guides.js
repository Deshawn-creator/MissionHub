const menu = document.querySelector('.guide-menu');
const trigger = menu.querySelector('summary');
document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('.guide-options a')) menu.open = false;
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        trigger.focus();
    }
});
menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

const categories = document.querySelectorAll('.guide-tabs a');
if (categories.length) {
    const panels = document.querySelectorAll('[data-guide]');
    function showCategory() {
        const active = Array.from(categories).find(link => link.hash === location.hash) || categories[0];
        for (const link of categories) {
            if (link === active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
        for (const panel of panels) panel.hidden = panel.dataset.guide !== active.id;
    }
    window.addEventListener('hashchange', showCategory);
    showCategory();
}
