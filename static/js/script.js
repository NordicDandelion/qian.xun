// 基本的JavaScript功能

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 导航栏响应式处理
function toggleNav() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}

// 页面加载完成后执行
window.addEventListener('load', function() {
    console.log('FFKKAQ Theme loaded');
});