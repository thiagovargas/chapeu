// GSAP Registration
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor (Desktop Only)
const cursor = document.getElementById('custom-cursor');
const cursorDot = document.getElementById('custom-cursor-dot');
let isDesktop = window.innerWidth >= 768;

window.addEventListener('resize', () => {
    isDesktop = window.innerWidth >= 768;
});

if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
        if (!isDesktop) return;

        // Show cursor on first move
        if (cursor.classList.contains('opacity-0')) {
            cursor.classList.remove('opacity-0');
            cursorDot.classList.remove('opacity-0');
        }

        gsap.to(cursor, {
            x: e.clientX - 12,
            y: e.clientY - 12,
            duration: 0.15,
            ease: "power2.out"
        });

        gsap.to(cursorDot, {
            x: e.clientX - 2,
            y: e.clientY - 2,
            duration: 0.05,
            ease: "power2.out"
        });
    });

    // Hover effects on clickable elements
    const clickables = document.querySelectorAll('a, button, .service-card, .gallery-item');

    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (!isDesktop) return;
            gsap.to(cursor, { scale: 1.5, borderColor: '#fff', duration: 0.2 });
            gsap.to(cursorDot, { opacity: 0, duration: 0.2 });
        });

        el.addEventListener('mouseleave', () => {
            if (!isDesktop) return;
            gsap.to(cursor, { scale: 1, borderColor: '#D4AF37', duration: 0.2 });
            gsap.to(cursorDot, { opacity: 1, duration: 0.2 });
        });
    });
}

// Navbar logic
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-black/80', 'py-2');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.add('py-4');
        navbar.classList.remove('bg-black/80', 'py-2');
    }
});

if (menuBtn && closeBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });

    closeBtn.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    });
}

// GSAP Animations
document.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();

    // Hero Custom Reveal
    tl.to('#hero-img', { scale: 1.05, opacity: 0.3, duration: 2.5, ease: "power2.out" })
        .to('#hero-badge', { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=1.5")
        .to('#hero-title-1', { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" }, "-=1.2")
        .to('#hero-title-2', { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" }, "-=1.0")
        .to('#hero-desc', { opacity: 1, duration: 1.5 }, "-=0.8")
        .to('#hero-cta', { opacity: 1, y: 0, duration: 1, ease: "back.out(1.7)" }, "-=1.0")
        .to('#hero-scroll', { opacity: 1, duration: 1 }, "-=0.5");

    // Reusable Scroll Animation Function
    const scrollReveal = (selector, y = 50, delay = 0, stagger = 0) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) return;

        // Ensure visibility if ScrollTrigger fails or is slow
        gsap.set(elements, { opacity: 0, y: y });

        ScrollTrigger.batch(elements, {
            onEnter: batch => gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                delay: delay,
                stagger: stagger,
                ease: "power4.out",
                overwrite: true
            }),
            start: "top 85%",
        });
    };

    // Apply Animations to Sections
    scrollReveal('#gallery-grid .gallery-item', 60, 0, 0.1);

    // Services staggered with more punch
    scrollReveal('#services .service-card', 80, 0.1, 0.2);

    // About Section
    scrollReveal('#about .about-img', 50, 0);
    scrollReveal('#about .about-text > *', 30, 0.2, 0.1);

    // Testimonials
    scrollReveal('#testimonials .testimonial-card', 50, 0.2, 0.15);

    // Instagram Section
    scrollReveal('#instagram-grid .instagram-card', 60, 0.2, 0.1);

    // Final CTA
    scrollReveal('#contact h2', 30, 0.2);
    scrollReveal('#contact p', 30, 0.3);
    scrollReveal('#contact a', 30, 0.4);

    // Parallax effect on Hero Image - adjusted for mobile
    gsap.to('#hero-img', {
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: isDesktop ? 150 : 50,
        ease: "none"
    });
});

// Instagram Carousel Logic
const instaPosts = [
    {
        img: "img_src/568744597_802961515787976_6993735262113122750_n.jpg",
        caption: "BARBA ITALIANA 🇮🇹\n\nPrecisão milimétrica. Simetria estratégica. Linhas construídas com intenção.\n\nNessa execução trabalhei a linha inferior alinhada ao eixo da mandíbula e linha superior definida, respeitando a densidade natural. Aqui a barba não é simplesmente aparada. Ela é desenhada para comunicar presença, autoridade e identidade.\n\nVisagismo aplicado na prática.",
        link: "https://www.instagram.com/natanaelchapeu/"
    },
    {
        img: "img_src/567481064_18511846846064404_7018368480064640207_n.jpg",
        caption: "Quantas pessoas você conhece que escolhem o barbeiro pelo Instagram?\n\nEle chegou até mim por aqui. Confiou no processo. E saiu com uma imagem mais alinhada com quem ele é hoje. Não foi sobre mudar tudo. Foi sobre ajustar o que já existia.\n\nSe você também acredita que imagem fala antes da palavra, talvez esse vídeo não tenha aparecido à toa.",
        link: "https://www.instagram.com/natanaelchapeu/"
    },
    {
        img: "img_src/566152267_18511309474064404_3714371978726020341_n.jpg",
        caption: "Bastidores da Transformação. Veja como a imagem certa abre portas e comunica a autoridade que você já possui.\n\nA precisão matemática de um fade impecável. Excelência em cada detalhe.",
        link: "https://www.instagram.com/natanaelchapeu/"
    },
    {
        img: "img_src/564360697_2014911109345758_6990455859421251409_n.jpg",
        caption: "A arte de esculpir o homem moderno. Agenda aberta para quem busca o topo e entende que sua imagem é seu maior ativo.",
        link: "https://www.instagram.com/natanaelchapeu/"
    },
    {
        img: "img_src/563909389_17908696719251964_1728637755085315980_n.jpg",
        caption: "Ritual de barboterapia: o equilíbrio entre autocuidado e estética de alto padrão. O refúgio do homem de sucesso.",
        link: "https://www.instagram.com/natanaelchapeu/"
    },
    { img: "img_src/558979756_782426977917962_836747623441452839_n.jpg", caption: "Visagismo e barba: a moldura perfeita para um rosto de autoridade.", link: "https://www.instagram.com/natanaelchapeu/" },
    { img: "img_src/554923495_17907071952251964_6957677215081761653_n.jpg", caption: "Combo Signature: a experiência completa que você merece.", link: "https://www.instagram.com/natanaelchapeu/" },
    { img: "img_src/532296458_18520617721036436_3512682476974415655_n.jpg", caption: "Evolução constante: o mestre nunca para de aprender novas técnicas.", link: "https://www.instagram.com/natanaelchapeu/" },
    { img: "img_src/525767599_1328230922340880_9034573158267610323_n.jpg", caption: "Pequenas mudanças criam grandes diferenças quando existe leitura técnica.", link: "https://www.instagram.com/natanaelchapeu/" },
    { img: "img_src/558979756_782426977917962_836747623441452839_n.jpg", caption: "Últimas vagas da semana. Garanta seu posicionamento estratégico.", link: "https://www.instagram.com/natanaelchapeu/" }
];

const swiper = new Swiper('.instagram-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    centeredSlides: true,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 4.5, spaceBetween: 30 },
    }
});

function openInstaModal(index) {
    const modal = document.getElementById('insta-modal');
    const img = document.getElementById('modal-img');
    const caption = document.getElementById('modal-caption');
    const link = document.getElementById('modal-link');

    const post = instaPosts[index];
    img.src = post.img;
    caption.textContent = post.caption;
    link.href = post.link;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

function closeInstaModal() {
    const modal = document.getElementById('insta-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on background click
document.getElementById('insta-modal').addEventListener('click', (e) => {
    if (e.target.id === 'insta-modal' || e.target.id === 'modal-bg') {
        closeInstaModal();
    }
});
