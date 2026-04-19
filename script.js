const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    // Thêm hoặc xóa class 'dark-mode' ở thẻ body
    body.classList.toggle('dark-mode');

    // Đổi chữ trên nút
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = 'Đổi giao diện (Light Mode)';
    } else {
        themeToggleBtn.textContent = 'Đổi giao diện (Dark Mode)';
    }
});