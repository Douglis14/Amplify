document.addEventListener("DOMContentLoaded", () => {
    inyectarElementos();
    initLoader();
    initCursor();
    initPageTransitions();
    initHeaderBehavior();
    initMobileMenu();
    initRevealAnimations();
});

function inyectarElementos() {
    if (!document.querySelector('.site-loader')) {
        const elementos = `
            <div class="site-loader">
                <h1 class="loader-logo">Amplify<span>.</span></h1>
                <div class="loader-line"></div>
            </div>
            <div class="custom-cursor"></div>
            <div class="page-transition"></div>
        `;
        document.body.insertAdjacentHTML('afterbegin', elementos);
    }
}

function initLoader() {
    const loader = document.querySelector(".site-loader");
    if (!loader) return;
    setTimeout(() => {
        loader.classList.add("hidden");
        setTimeout(() => loader.remove(), 1000); 
    }, 1800);
}

/* ==========================================
   CURSOR CON INERCIA (LERP) Y EFECTO MAGNÉTICO
========================================== */
/* ==========================================
   CURSOR CON INERCIA Y EFECTO MAGNÉTICO
========================================== */
/* ==========================================
   CURSOR CON INERCIA Y EFECTOS DINÁMICOS
========================================== */
/* ==========================================
   CURSOR CON INERCIA Y EFECTOS DINÁMICOS
========================================== */
function initCursor() {
    const cursor = document.querySelector(".custom-cursor");
    if (!cursor) return;
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        currentX += (mouseX - currentX) * 0.15; 
        currentY += (mouseY - currentY) * 0.15;
        
        cursor.style.left = currentX + "px";
        cursor.style.top = currentY + "px";
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Aquí está el selector actualizado con h1, h2 y .marquee
    document.querySelectorAll("a, button, .hover-lift, .portfolio-image, .hero-image-main, .area-image, h1, h2, h3, .marquee").forEach((el) => {
        
        el.addEventListener("mouseenter", () => {
            cursor.classList.add("active");
            
            // Calculamos qué tan grande es el elemento
            const rect = el.getBoundingClientRect();
            const fontSize = parseFloat(window.getComputedStyle(el).fontSize);
            
            // Calculamos una escala proporcional (mínimo 4x, máximo 12x)
            // Esto asegura que siempre sea más grande que la letra
            let scale = Math.min(Math.max(rect.height / 10, 4), 12);
            
            // Aplicamos la escala al cursor
            cursor.style.setProperty('--cursor-scale', scale);
        });
        
        el.addEventListener("mouseleave", () => {
            cursor.classList.remove("active");
            // Resetear escala
            cursor.style.removeProperty('--cursor-scale');
            
            if (el.classList.contains('primary-button') || el.classList.contains('header-cta') || el.classList.contains('secondary-button')) {
                el.style.transform = `translate(0px, 0px)`; 
            }
        });
        
        // Lógica de atracción (magnetismo) para los botones principales
        if (el.classList.contains('primary-button') || el.classList.contains('header-cta') || el.classList.contains('secondary-button')) {
            el.addEventListener("mousemove", (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            });
        }
    });
}
function initPageTransitions() {
    const transitionLayer = document.querySelector(".page-transition");
    if (!transitionLayer) return;
    document.querySelectorAll("a[href]").forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !href.startsWith("mailto") && link.target !== "_blank") {
                e.preventDefault();
                transitionLayer.classList.add("active");
                setTimeout(() => window.location.href = href, 600);
            }
        });
    });
}

function initHeaderBehavior() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 40) {
            // Negro verdadero con opacidad, en lugar de gris
            header.style.background = "rgba(0, 0, 0, 0.6)";
            header.style.backdropFilter = "blur(12px)";
            header.style.borderBottom = "1px solid rgba(255, 255, 255, 0.05)";
        } else {
            header.style.background = "transparent";
            header.style.backdropFilter = "none";
            header.style.borderBottom = "1px solid transparent";
        }
        header.style.transform = (currentScroll > lastScroll && currentScroll > 120) ? "translateY(-100%)" : "translateY(0%)";
        lastScroll = currentScroll;
    });
}

function initMobileMenu() {
    const btn = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-navigation");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
        nav.classList.toggle("mobile-active");
        btn.classList.toggle("active");
        document.body.style.overflow = nav.classList.contains("mobile-active") ? "hidden" : "";
    });
}

function initRevealAnimations() {
    const elements = document.querySelectorAll(".fade-up, .fade-left, .fade-right, .scale-in");
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = "running";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    elements.forEach(el => {
        el.style.animationPlayState = "paused";
        observer.observe(el);
    });
}
