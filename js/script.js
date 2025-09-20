// ===== متغيرات عامة =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
let slideInterval;

// ===== تشغيل الكود عند تحميل الصفحة =====
document.addEventListener('DOMContentLoaded', function() {
    initializeSlider();
    initializeFormValidation();
    initializePasswordStrength();
    initializeTooltips();
    
    // استخدام jQuery مرة واحدة كما هو مطلوب - لإخفاء/إظهار عنصر
    $(document).ready(function() {
        // إخفاء وإظهار sidebar عند النقر على زر معين
        $('.toggle-sidebar').click(function() {
            $('.sidebar').fadeToggle(500);
        });
        
        // إضافة زر toggle للـ sidebar في الصفحات المحمولة
        if (window.innerWidth <= 768) {
            $('body').prepend('<button class="toggle-sidebar" style="position: fixed; top: 100px; right: 20px; z-index: 1001; background: #667eea; color: white; border: none; padding: 10px; border-radius: 50%; cursor: pointer;"><i class="fas fa-bars"></i></button>');
        }
    });
});

// ===== عارض الصور (WowSlider بديل) =====
function initializeSlider() {
    if (slides.length === 0) return;
    
    // إظهار الشريحة الأولى
    showSlide(0);
    
    // تشغيل التبديل التلقائي
    startSlideShow();
    
    // إضافة مستمعي الأحداث للأزرار
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopSlideShow();
            previousSlide();
            startSlideShow();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }
    
    // إيقاف التبديل عند hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopSlideShow);
        sliderContainer.addEventListener('mouseleave', startSlideShow);
    }
}

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000); // تغيير كل 5 ثوان
}

function stopSlideShow() {
    clearInterval(slideInterval);
}

// ===== التحقق من صحة البيانات =====
function initializeFormValidation() {
    // التحقق من نموذج تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // التحقق من نموذج التسجيل
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterSubmit);
    }
    
    // التحقق من نموذج الاتصال
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // مسح الأخطاء السابقة
    clearErrors();
    
    let isValid = true;
    
    // التحقق من البريد الإلكتروني
    if (!email) {
        showError('emailError', 'البريد الإلكتروني مطلوب');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'البريد الإلكتروني غير صحيح');
        isValid = false;
    }
    
    // التحقق من كلمة المرور
    if (!password) {
        showError('passwordError', 'كلمة المرور مطلوبة');
        isValid = false;
    } else if (password.length < 6) {
        showError('passwordError', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        isValid = false;
    }
    
    if (isValid) {
        // محاكاة عملية تسجيل الدخول
        simulateLogin(email, password);
    }
}

function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        username: document.getElementById('username').value,
        email: document.getElementById('registerEmail').value,
        phone: document.getElementById('phone').value,
        password: document.getElementById('registerPassword').value,
        confirmPassword: document.getElementById('confirmPassword').value,
        birthDate: document.getElementById('birthDate').value,
        gender: document.getElementById('gender').value,
        agreeTerms: document.getElementById('agreeTerms').checked
    };
    
    // مسح الأخطاء السابقة
    clearErrors();
    
    let isValid = true;
    
    // التحقق من الاسم الأول
    if (!formData.firstName) {
        showError('firstNameError', 'الاسم الأول مطلوب');
        isValid = false;
    } else if (formData.firstName.length < 2) {
        showError('firstNameError', 'الاسم الأول يجب أن يكون حرفين على الأقل');
        isValid = false;
    }
    
    // التحقق من الاسم الأخير
    if (!formData.lastName) {
        showError('lastNameError', 'الاسم الأخير مطلوب');
        isValid = false;
    } else if (formData.lastName.length < 2) {
        showError('lastNameError', 'الاسم الأخير يجب أن يكون حرفين على الأقل');
        isValid = false;
    }
    
    // التحقق من اسم المستخدم
    if (!formData.username) {
        showError('usernameError', 'اسم المستخدم مطلوب');
        isValid = false;
    } else if (!isValidUsername(formData.username)) {
        showError('usernameError', 'اسم المستخدم يجب أن يكون بين 3-20 حرف ويحتوي على أحرف وأرقام فقط');
        isValid = false;
    }
    
    // التحقق من البريد الإلكتروني
    if (!formData.email) {
        showError('emailError', 'البريد الإلكتروني مطلوب');
        isValid = false;
    } else if (!isValidEmail(formData.email)) {
        showError('emailError', 'البريد الإلكتروني غير صحيح');
        isValid = false;
    }
    
    // التحقق من رقم الهاتف (اختياري)
    if (formData.phone && !isValidPhone(formData.phone)) {
        showError('phoneError', 'رقم الهاتف غير صحيح');
        isValid = false;
    }
    
    // التحقق من كلمة المرور
    if (!formData.password) {
        showError('passwordError', 'كلمة المرور مطلوبة');
        isValid = false;
    } else if (!isStrongPassword(formData.password)) {
        showError('passwordError', 'كلمة المرور ضعيفة. يجب أن تحتوي على 8 أحرف على الأقل مع أحرف كبيرة وصغيرة وأرقام ورموز');
        isValid = false;
    }
    
    // التحقق من تأكيد كلمة المرور
    if (!formData.confirmPassword) {
        showError('confirmPasswordError', 'تأكيد كلمة المرور مطلوب');
        isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
        showError('confirmPasswordError', 'كلمة المرور وتأكيدها غير متطابقين');
        isValid = false;
    }
    
    // التحقق من تاريخ الميلاد
    if (!formData.birthDate) {
        showError('birthDateError', 'تاريخ الميلاد مطلوب');
        isValid = false;
    } else if (!isValidAge(formData.birthDate)) {
        showError('birthDateError', 'يجب أن تكون 13 سنة على الأقل');
        isValid = false;
    }
    
    // التحقق من الجنس
    if (!formData.gender) {
        showError('genderError', 'الجنس مطلوب');
        isValid = false;
    }
    
    // التحقق من الموافقة على الشروط
    if (!formData.agreeTerms) {
        showError('agreeTermsError', 'يجب الموافقة على الشروط والأحكام');
        isValid = false;
    }
    
    if (isValid) {
        // محاكاة عملية التسجيل
        simulateRegistration(formData);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    let isValid = true;
    
    if (!name) {
        alert('الاسم مطلوب');
        isValid = false;
    }
    
    if (!email || !isValidEmail(email)) {
        alert('البريد الإلكتروني غير صحيح');
        isValid = false;
    }
    
    if (!subject) {
        alert('الموضوع مطلوب');
        isValid = false;
    }
    
    if (!message) {
        alert('الرسالة مطلوبة');
        isValid = false;
    }
    
    if (isValid) {
        showToast('تم إرسال رسالتك بنجاح! سنرد عليك قريباً.', 'success');
        document.getElementById('contactForm').reset();
    }
}

// ===== دوال التحقق من صحة البيانات =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function isStrongPassword(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
}

function isValidAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    const age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age >= 13;
}

// ===== عرض وإخفاء الأخطاء =====
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.classList.remove('show');
    });
}

// ===== قوة كلمة المرور =====
function initializePasswordStrength() {
    const passwordInput = document.getElementById('registerPassword');
    if (passwordInput) {
        passwordInput.addEventListener('input', updatePasswordStrength);
    }
}

function updatePasswordStrength() {
    const password = document.getElementById('registerPassword').value;
    const strengthBar = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    const requirements = document.getElementById('passwordRequirements');
    
    if (!strengthBar || !strengthText) return;
    
    let score = 0;
    let feedback = '';
    
    // التحقق من المتطلبات
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /\d/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    
    // تحديث قائمة المتطلبات
    if (requirements) {
        updateRequirement('lengthReq', checks.length);
        updateRequirement('uppercaseReq', checks.uppercase);
        updateRequirement('lowercaseReq', checks.lowercase);
        updateRequirement('numberReq', checks.number);
        updateRequirement('specialReq', checks.special);
    }
    
    // حساب النقاط
    Object.values(checks).forEach(check => {
        if (check) score++;
    });
    
    // تحديث شريط القوة
    const percentage = (score / 5) * 100;
    strengthBar.style.width = percentage + '%';
    
    // تحديد اللون والنص
    if (score === 0) {
        strengthBar.style.background = '#e9ecef';
        feedback = 'قوة كلمة المرور';
    } else if (score <= 2) {
        strengthBar.style.background = '#dc3545';
        feedback = 'ضعيفة';
    } else if (score <= 3) {
        strengthBar.style.background = '#ffc107';
        feedback = 'متوسطة';
    } else if (score <= 4) {
        strengthBar.style.background = '#28a745';
        feedback = 'قوية';
    } else {
        strengthBar.style.background = '#007bff';
        feedback = 'قوية جداً';
    }
    
    strengthText.textContent = feedback;
}

function updateRequirement(elementId, isValid) {
    const element = document.getElementById(elementId);
    if (element) {
        const icon = element.querySelector('i');
        if (isValid) {
            element.classList.add('valid');
            element.classList.remove('invalid');
            icon.className = 'fas fa-check';
        } else {
            element.classList.add('invalid');
            element.classList.remove('valid');
            icon.className = 'fas fa-times';
        }
    }
}

// ===== إظهار/إخفاء كلمة المرور =====
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// ===== Toast Notifications =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.querySelector('.toast-message');
    const toastIcon = document.querySelector('.toast-icon');
    
    if (!toast || !toastMessage || !toastIcon) return;
    
    // تحديد الأيقونة حسب النوع
    let iconClass = '';
    switch (type) {
        case 'success':
            iconClass = 'fas fa-check-circle';
            break;
        case 'error':
            iconClass = 'fas fa-exclamation-circle';
            break;
        case 'warning':
            iconClass = 'fas fa-exclamation-triangle';
            break;
        default:
            iconClass = 'fas fa-info-circle';
    }
    
    // تحديث المحتوى
    toastMessage.textContent = message;
    toastIcon.className = iconClass;
    
    // إزالة الفئات السابقة وإضافة الجديدة
    toast.className = `toast-notification ${type}`;
    
    // إظهار التنبيه
    toast.classList.add('show');
    
    // إخفاء التنبيه بعد 5 ثوان
    setTimeout(() => {
        hideToast();
    }, 5000);
}

function hideToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.remove('show');
    }
}

// ===== محاكاة عمليات تسجيل الدخول والتسجيل =====
function simulateLogin(email, password) {
    // محاكاة تأخير الشبكة
    const loginBtn = document.querySelector('.login-btn');
    const originalText = loginBtn.innerHTML;
    
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري تسجيل الدخول...';
    loginBtn.disabled = true;
    
    setTimeout(() => {
        // محاكاة نجاح تسجيل الدخول
        if (email === 'test@example.com' && password === 'password123') {
            showToast('تم تسجيل الدخول بنجاح! مرحباً بك في Anime Slayers', 'success');
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 2000);
        } else {
            showToast('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
        }
        
        loginBtn.innerHTML = originalText;
        loginBtn.disabled = false;
    }, 2000);
}

function simulateRegistration(formData) {
    const registerBtn = document.querySelector('.register-btn');
    const originalText = registerBtn.innerHTML;
    
    registerBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري إنشاء الحساب...';
    registerBtn.disabled = true;
    
    setTimeout(() => {
        showToast('تم إنشاء حسابك بنجاح! مرحباً بك في مجتمع Anime Slayers', 'success');
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
        registerBtn.innerHTML = originalText;
        registerBtn.disabled = false;
    }, 3000);
}

// ===== Modal مع Ajax =====
function showServiceModal(serviceType) {
    const modal = new bootstrap.Modal(document.getElementById('serviceModal'));
    const modalTitle = document.getElementById('serviceModalTitle');
    const modalBody = document.getElementById('serviceModalBody');
    
    // تحديث عنوان النافذة
    modalTitle.textContent = 'جاري التحميل...';
    modalBody.innerHTML = '<div class="text-center"><i class="fas fa-spinner fa-spin fa-2x"></i><p>جاري تحميل تفاصيل الخدمة...</p></div>';
    
    // إظهار النافذة
    modal.show();
    
    // محاكاة طلب Ajax
    setTimeout(() => {
        loadServiceDetails(serviceType, modalTitle, modalBody);
    }, 1500);
}

function loadServiceDetails(serviceType, modalTitle, modalBody) {
    let title = '';
    let content = '';
    
    switch (serviceType) {
        case 'streaming':
            title = 'خدمة مشاهدة الحلقات';
            content = `
                <div class="service-details">
                    <h4>مميزات الخدمة:</h4>
                    <ul>
                        <li>مشاهدة غير محدودة لآلاف الحلقات</li>
                        <li>جودة HD و 4K</li>
                        <li>ترجمة احترافية للعربية</li>
                        <li>تحميل للمشاهدة بدون إنترنت</li>
                        <li>مزامنة عبر جميع الأجهزة</li>
                    </ul>
                    <h4>الأسعار:</h4>
                    <p><strong>الخطة الأساسية:</strong> مجاناً (مع إعلانات)</p>
                    <p><strong>الخطة المميزة:</strong> $9.99/شهر</p>
                    <p><strong>خطة VIP:</strong> $19.99/شهر</p>
                </div>
            `;
            break;
        case 'community':
            title = 'مجتمع Anime Slayers';
            content = `
                <div class="service-details">
                    <h4>ما يمكنك فعله:</h4>
                    <ul>
                        <li>المشاركة في المناقشات الحية</li>
                        <li>إنشاء مجموعات خاصة مع الأصدقاء</li>
                        <li>مشاركة الآراء والتقييمات</li>
                        <li>المشاركة في المسابقات</li>
                        <li>الحصول على شارات وإنجازات</li>
                    </ul>
                    <h4>إحصائيات المجتمع:</h4>
                    <p><strong>الأعضاء النشطون:</strong> 10,000+</p>
                    <p><strong>المناقشات اليومية:</strong> 500+</p>
                    <p><strong>المشاركات الشهرية:</strong> 15,000+</p>
                </div>
            `;
            break;
        case 'reviews':
            title = 'نظام التقييمات والآراء';
            content = `
                <div class="service-details">
                    <h4>مميزات النظام:</h4>
                    <ul>
                        <li>تقييم الحلقات والسلاسل</li>
                        <li>كتابة مراجعات مفصلة</li>
                        <li>قراءة آراء المجتمع</li>
                        <li>نظام التصويت على المراجعات</li>
                        <li>توصيات شخصية</li>
                    </ul>
                    <h4>كيفية الاستخدام:</h4>
                    <p>1. شاهد الحلقة أو السلسلة</p>
                    <p>2. اكتب تقييمك ومراجعتك</p>
                    <p>3. شارك رأيك مع المجتمع</p>
                    <p>4. اقرأ آراء الآخرين</p>
                </div>
            `;
            break;
    }
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
}

// ===== تهيئة Tooltips =====
function initializeTooltips() {
    // تهيئة tooltips لـ Bootstrap إذا كانت متوفرة
    if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
}

// ===== وظائف إضافية =====

// تأثير الكتابة المتحركة
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// تأثير العد التصاعدي للأرقام
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    updateCounter();
}

// تهيئة العدادات عند ظهورها في الشاشة
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent.replace(/[^\d]/g, ''));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// تشغيل العدادات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initializeCounters);

// ===== تأثيرات التمرير =====
window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(26, 26, 46, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(45deg, #1a1a2e, #16213e)';
        header.style.backdropFilter = 'none';
    }
});

// ===== تأثير Parallax بسيط =====
window.addEventListener('scroll', function() {
    const parallaxElements = document.querySelectorAll('.parallax');
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
        const rate = scrolled * -0.5;
        element.style.transform = `translateY(${rate}px)`;
    });
});

// ===== حفظ تفضيلات المستخدم =====
function saveUserPreference(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getUserPreference(key, defaultValue = null) {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
}

// ===== تهيئة الوضع المظلم (اختياري) =====
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const isDarkMode = getUserPreference('darkMode', false);
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const newDarkMode = document.body.classList.contains('dark-mode');
            saveUserPreference('darkMode', newDarkMode);
        });
    }
}

// ===== تهيئة البحث المباشر =====
function initializeLiveSearch() {
    const searchInput = document.getElementById('liveSearch');
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            if (query.length > 2) {
                searchTimeout = setTimeout(() => {
                    performSearch(query);
                }, 300);
            }
        });
    }
}

function performSearch(query) {
    // محاكاة البحث
    console.log('البحث عن:', query);
    // هنا يمكن إضافة منطق البحث الفعلي
}

// ===== معالجة الأخطاء العامة =====
window.addEventListener('error', function(e) {
    console.error('خطأ في JavaScript:', e.error);
    // يمكن إضافة تسجيل الأخطاء هنا
});

// ===== تحسين الأداء =====
// تأخير تحميل الصور
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// تشغيل تحميل الصور المؤجل
document.addEventListener('DOMContentLoaded', lazyLoadImages);

