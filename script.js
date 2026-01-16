document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Initialize AOS Animation Library
    AOS.init({
        duration: 800,
        once: true,
        offset: 50
    });

    // 2. Theme Toggle Logic (Light/Dark)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check LocalStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    setTheme(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const newTheme = htmlElement.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update Icon
        if (theme === 'dark') {
            themeIcon.className = 'bi bi-sun-fill';
            themeToggleBtn.classList.replace('btn-primary', 'btn-light');
        } else {
            themeIcon.className = 'bi bi-moon-stars-fill';
            themeToggleBtn.classList.replace('btn-light', 'btn-primary');
        }
    }

    // 3. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm', 'py-2');
            navbar.classList.remove('py-3');
        } else {
            navbar.classList.remove('shadow-sm', 'py-2');
            navbar.classList.add('py-3');
        }
    });

    // 4. Number Counter Animation (for stats)
    const counters = document.querySelectorAll('.count-up');
    const speed = 200;

    const runCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(() => runCounter(counter), 20);
        } else {
            counter.innerText = target + (target > 100 ? '+' : '');
        }
    };

    // Trigger counter when in viewport
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));


    // 5. Initial Call for Appointment Handling
    // (Logic for form submission handled below)


    // 6. Appointment Form Handling (Simulation)
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        // Simulate loading
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';
        
        setTimeout(() => {
            btn.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Confirmed!';
            btn.classList.replace('btn-primary', 'btn-success');
            
            // Reset after 3 seconds
            setTimeout(() => {
                form.reset();
                btn.disabled = false;
                btn.innerHTML = originalText;
                btn.classList.replace('btn-success', 'btn-primary');
                alert("Appointment request sent successfully! We will contact you shortly.");
            }, 2000);
        }, 1500);
    });

});