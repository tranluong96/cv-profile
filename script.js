document.addEventListener('DOMContentLoaded', () => {
    // --- 1. KHỞI TẠO CÁC PHẦN TỬ ---
    const body = document.body;
    const btnEn = document.getElementById('btn-en');
    const btnVi = document.getElementById('btn-vi');
    const tagline = document.querySelector('.tagline');

    // Lưu văn bản gốc cho hiệu ứng gõ chữ (ưu tiên tiếng Anh mặc định)
    const typeText = tagline.getAttribute('data-en') || tagline.innerText;
    tagline.innerText = '';
    let charIndex = 0;

    // --- 2. HIỆU ỨNG GÕ CHỮ (TYPEWRITER) ---
    function typeWriter() {
        if (charIndex < typeText.length) {
            tagline.innerHTML += typeText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        }
    }

    // --- 3. HIỆU ỨNG CUỘN TRANG (INTERSECTION OBSERVER) ---

    // Thanh Skill chạy khi cuộn tới
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.querySelector('.progress');
                if (progress) {
                    const width = progress.getAttribute('style').split(': ')[1];
                    progress.style.width = width;
                    progress.style.animation = 'skillFill 2s ease-out forwards';
                }
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Các Section hiện dần lên (Reveal)
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // --- 4. CHỨC NĂNG CHUYỂN NGÔN NGỮ ---
    function changeLanguage(lang) {
        // Cập nhật UI nút bấm
        if (lang === 'vi') {
            btnVi.classList.add('active');
            btnEn.classList.remove('active');
        } else {
            btnEn.classList.add('active');
            btnVi.classList.remove('active');
        }

        // Dịch các nội dung có data-en/data-vi
        const elements = document.querySelectorAll('[data-en]');
        elements.forEach(el => {
            const translation = el.getAttribute(`data-${lang}`);
            if (translation) {
                // Kiểm tra nếu nội dung chứa HTML (như strong, i)
                if (translation.includes('<') || el.children.length > 0) {
                    el.innerHTML = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });

        // Xử lý riêng cho Tagline nếu đang chạy typewriter
        // (Nếu đổi ngôn ngữ sau khi gõ xong, cập nhật text luôn)
        if (charIndex >= typeText.length) {
            tagline.innerHTML = tagline.getAttribute(`data-${lang}`);
        }
    }

    // --- 5. KÍCH HOẠT CÁC TÍNH NĂNG ---

    // Chạy Typewriter
    typeWriter();

    // Kích hoạt Observer cho Skills
    document.querySelectorAll('.skill-item').forEach(item => {
        skillObserver.observe(item);
    });

    // Kích hoạt Observer cho Sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(section);
    });

    // Gán sự kiện đổi ngôn ngữ
    if (btnEn && btnVi) {
        btnEn.addEventListener('click', () => changeLanguage('en'));
        btnVi.addEventListener('click', () => changeLanguage('vi'));
    }
});