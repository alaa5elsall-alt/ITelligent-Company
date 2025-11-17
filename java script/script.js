// الدالة المسؤولة عن فتح وغلق قائمة الجوال
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden'); // تبديل كلاس 'hidden' لإخفاء/إظهار القائمة
}

// ربط الدالة بزر القائمة
document.getElementById('mobile-menu-button').addEventListener('click', toggleMobileMenu);

// وظيفة ضمان التمرير السلس وإغلاق قائمة الجوال بعد النقر
document.querySelectorAll('.nav-link, #mobile-menu a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // التحقق من أن الرابط يشير إلى قسم داخلي
        if (this.getAttribute('href').length > 1 && this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            // التمرير السلس إلى القسم المطلوب
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            // إخفاء قائمة الجوال بعد النقر عليها (إذا كانت مفتوحة)
            const mobileMenu = document.getElementById('mobile-menu');
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMobileMenu();
            }
        }
    });
});