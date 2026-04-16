import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion/+esm";

// ====== Initialize Lucide Icons ======
try {
    lucide.createIcons();
} catch (e) {
    console.error("Lucide icons failed to load:", e);
}

// ====== Current Year ======
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ====== Skills Data ======
const skills = [
    { name: 'Next.js', icon: 'assets/skill/Next.js.png', category: 'frontend' },
    { name: 'React', icon: 'assets/skill/React.png', category: 'frontend' },
    { name: 'Vue.js', icon: 'assets/skill/Vue.js.png', category: 'frontend' },
    { name: 'Nuxt JS', icon: 'assets/skill/Nuxt JS.png', category: 'frontend' },
    { name: 'Tailwind', icon: 'assets/skill/Tailwind CSS.png', category: 'frontend' },
    { name: 'Bootstrap', icon: 'assets/skill/Bootstrap.png', category: 'frontend' },
    { name: 'TypeScript', icon: 'assets/skill/TypeScript.png', category: 'frontend' },
    { name: 'Vite.js', icon: 'assets/skill/Vite.js.png', category: 'frontend' },
    { name: 'Laravel', icon: 'assets/skill/Laravel.png', category: 'backend' },
    { name: 'CodeIgniter', icon: 'assets/skill/CodeIgniter.png', category: 'backend' },
    { name: 'PHP', icon: 'assets/skill/PHP.png', category: 'backend' },
    { name: 'Python', icon: 'assets/skill/Python.png', category: 'backend' },
    { name: 'MySQL', icon: 'assets/skill/MySQL.png', category: 'backend' },
    { name: 'Firebase', icon: 'assets/skill/Firebase.png', category: 'backend' },
    { name: 'Livewire', icon: 'assets/skill/Livewire.png', category: 'backend' },
    { name: 'Flutter', icon: 'assets/skill/Flutter.png', category: 'mobile' },
    { name: 'Kotlin', icon: 'assets/skill/Kotlin.png', category: 'mobile' },
    { name: 'Android', icon: 'assets/skill/Android.png', category: 'mobile' },
    { name: 'Capacitor', icon: 'assets/skill/Capacitor.png', category: 'mobile' },
    { name: 'Figma', icon: 'assets/skill/Figma.png', category: 'tools' },
    { name: 'Photoshop', icon: 'assets/skill/Adobe Photoshop.png', category: 'tools' },
    { name: 'Illustrator', icon: 'assets/skill/Adobe Illustrator.png', category: 'tools' },
];

/**
 * Robust Reveal Logic to prevent "blank spots"
 */
function revealElement(el, isStaggered = false, index = 0) {
    if (!el) return;
    animate(
        el,
        { opacity: 1, y: 0 },
        {
            duration: 0.8,
            delay: isStaggered ? index * 0.08 : 0,
            easing: [0.16, 1, 0.3, 1]
        }
    );
}

// ====== Scroll Animations with Motion ======
function initScrollAnimations() {
    try {
        // Separate individual reveals from staggered reveals
        const reveals = document.querySelectorAll(".reveal:not(.stagger-children .reveal)");
        reveals.forEach(el => {
            inView(el, () => {
                revealElement(el);
            }, { amount: 0 });
        });

        const staggeredGroups = document.querySelectorAll(".stagger-children");
        staggeredGroups.forEach(group => {
            inView(group, () => {
                const children = group.querySelectorAll(".reveal");
                children.forEach((child, idx) => revealElement(child, true, idx));
            }, { amount: 0 });
        });

    } catch (e) {
        console.error("Animations failed:", e);
        document.querySelectorAll('.reveal').forEach(el => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        });
    }
}

// ====== Render Skills (Mind-Map Version) ======
function renderSkills() {
    const leftContainer = document.getElementById('skills-left');
    const rightContainer = document.getElementById('skills-right');
    const centerNode = document.querySelector('.skills-center-node');
    if (!leftContainer || !rightContainer || !centerNode) return;

    // Select skills for mind-map (6 for each side)
    const leftSkills = [
        { name: 'Next.js', icon: 'assets/skill/nextjs-icon.png' },
        { name: 'React', icon: 'assets/skill/React.png' },
        { name: 'Flutter', icon: 'assets/skill/Flutter.png' },
        { name: 'TypeScript', icon: 'assets/skill/TypeScript.png' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'Tailwind', icon: 'assets/skill/Tailwind CSS.png' },
    ];

    const rightSkills = [
        { name: 'Laravel', icon: 'assets/skill/Laravel.png' },
        { name: 'Python', icon: 'assets/skill/Python.png' },
        { name: 'Kotlin', icon: 'assets/skill/Kotlin.png' },
        { name: 'Figma', icon: 'assets/skill/Figma.png' },
        { name: 'Bootstrap', icon: 'assets/skill/Bootstrap.png' },
        { name: 'Vue.js', icon: 'assets/skill/Vue.js.png' },
    ];


    const renderItem = (skill, side) => `
        <div class="skill-node reveal" data-skill="${skill.name}" data-side="${side}">
            <img src="${skill.icon}" alt="${skill.name}">
        </div>
    `;

    leftContainer.innerHTML = leftSkills.map(s => renderItem(s, 'left')).join('');
    rightContainer.innerHTML = rightSkills.map(s => renderItem(s, 'right')).join('');

    // Re-trigger animations for the new elements
    setTimeout(() => {
        // Animate them
        const newReveals = document.querySelectorAll(".skill-node.reveal");
        newReveals.forEach((el, idx) => {
            animate(el, { opacity: 1, y: 0 }, { delay: idx * 0.05, duration: 0.6 });
        });

        // Initial drawing of lines - run multiple times to catch animation frames
        drawConnections();
        setTimeout(drawConnections, 100);
        setTimeout(drawConnections, 300);
        setTimeout(drawConnections, 600);
        setTimeout(drawConnections, 1000);
    }, 100);
}

// ====== Draw SVG Connections ======
function drawConnections() {
    const svg = document.getElementById('skills-lines');
    const centerNode = document.querySelector('.skills-center-node');
    if (!svg || !centerNode) return;

    // Clear existing lines
    svg.innerHTML = '';

    // SVG lines are now enabled for all screen sizes
    // if (window.innerWidth < 768) return;

    const svgRect = svg.getBoundingClientRect();
    const centerRect = centerNode.getBoundingClientRect();

    // Center point of the skills center node relative to SVG
    const cx = centerRect.left - svgRect.left + centerRect.width / 2;
    const cy = centerRect.top - svgRect.top + centerRect.height / 2;

    const skillNodes = document.querySelectorAll('.skill-node');
    skillNodes.forEach((node) => {
        const nodeRect = node.getBoundingClientRect();
        const side = node.dataset.side;

        // Connection point on the skill node (exact center)
        const nx = nodeRect.left - svgRect.left + nodeRect.width / 2;
        const ny = nodeRect.top - svgRect.top + nodeRect.height / 2;

        // Connection point on the center node (side edges)
        const startX = side === 'left'
            ? centerRect.left - svgRect.left
            : centerRect.right - svgRect.left;
        const startY = cy;

        // Create Bezier curve
        // The control point should move horizontal then curve
        const cp1x = startX + (side === 'left' ? -40 : 40);
        const cp2x = nx + (side === 'left' ? 40 : -40);

        const d = `M ${startX} ${startY} C ${cp1x} ${startY}, ${cp2x} ${ny}, ${nx} ${ny}`;

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("class", "connection-line");
        path.id = `line-${node.dataset.skill.replace(/\s+/g, '-')}`;

        svg.appendChild(path);

        // Hover effect linkage
        node.addEventListener('mouseenter', () => path.classList.add('active'));
        node.addEventListener('mouseleave', () => path.classList.remove('active'));
    });
}

// Window resize handler for connections
window.addEventListener('resize', () => {
    requestAnimationFrame(drawConnections);
});

// Update window.filterSkills to do nothing or fallback
window.filterSkills = (category) => {
    // We can either keep grid for filters or just scroll to skills
    console.log("Filters disabled in Mind-Map view");
};


// ====== Navbar Scroll Effect ======
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    const sections = document.querySelectorAll('section[id]');
    const currentScroll = window.scrollY;
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', currentScroll >= top && currentScroll < top + height);
        }
    });
}, { passive: true });

// ====== Mobile Menu ======
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileClose = document.getElementById('mobileClose');

function openMobileMenu() {
    if (!mobileMenu || !mobileMenuOverlay) return;
    mobileMenu.classList.add('open');
    try {
        animate(mobileMenu, { x: ["100%", "0%"] }, { duration: 0.5, easing: [0.16, 1, 0.3, 1] });
        animate(mobileMenuOverlay, { opacity: 1 }, { duration: 0.3 });
    } catch (e) {
        mobileMenuOverlay.style.opacity = '1';
    }
    mobileMenuOverlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    if (!mobileMenu || !mobileMenuOverlay) return;
    try {
        animate(mobileMenu, { x: "100%" }, { duration: 0.4, easing: [0.16, 1, 0.3, 1] }).finished.then(() => {
            mobileMenu.classList.remove('open');
        });
        animate(mobileMenuOverlay, { opacity: 0 }, { duration: 0.3 });
    } catch (e) {
        mobileMenu.classList.remove('open');
        mobileMenuOverlay.style.opacity = '0';
    }
    mobileMenuOverlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
}

if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMobileMenu);
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ====== Typing Effect ======
const roles = ['Fullstack Developer', 'UI/UX Enthusiast', 'Web Artisan', 'Problem Solver'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedRole');

function typeRole() {
    if (!typedEl) return;
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 80;
    if (!isDeleting && charIndex === currentRole.length) {
        speed = 2500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }
    setTimeout(typeRole, speed);
}

// ====== Interactive Spotlight & Magnetic ======
function initInteractiveUI() {
    // 1. Glow Cards (Spotlight)
    document.addEventListener("mousemove", (e) => {
        document.querySelectorAll(".glow-card").forEach(card => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
            card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        });
    });

    // 2. Magnetic Elements
    document.querySelectorAll(".magnetic").forEach(el => {
        el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const maxDist = 15; // Strength of the magnetic pull

            const distX = ((e.clientX - centerX) / (rect.width / 2)) * maxDist;
            const distY = ((e.clientY - centerY) / (rect.height / 2)) * maxDist;

            el.style.transform = `translate(${distX}px, ${distY}px)`;
        });

        el.addEventListener("mouseleave", () => {
            el.style.transform = `translate(0px, 0px)`;
            // Wait for transition to reset the element
            setTimeout(() => {
                el.style.transform = '';
            }, 300);
        });
    });

    // 3. Parallax Images
    window.addEventListener("scroll", () => {
        requestAnimationFrame(() => {
            document.querySelectorAll(".parallax-img").forEach(img => {
                const speed = parseFloat(img.getAttribute("data-speed")) || 0.1;
                const rect = img.parentElement.getBoundingClientRect();

                // Only process visible elements
                if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                    const centerOffset = window.innerHeight / 2 - (rect.top + rect.height / 2);
                    img.style.transform = `translateY(${centerOffset * speed}px) scale(1.1)`; // Maintain scale for hover effect
                }
            });
        });
    }, { passive: true });

    // 4. 3D Tilt Effect for Project Cards
    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            // Limit the maximum tilt angle (in degrees)
            const maxRotation = 10;
            const rotateY = ((mouseX - centerX) / centerX) * maxRotation;
            const rotateX = -((mouseY - centerY) / centerY) * maxRotation;

            // Use extremely fast transition for real-time tracking
            card.style.transition = 'transform 0.1s ease-out';
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener("mouseleave", () => {
            // Restore native slow transition for smooth snap back to origin
            card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

// ====== Initial Render ======
function init() {
    renderSkills();
    typeRole();
    initScrollAnimations();
    initInteractiveUI();
    initParticles();

    // Force reveal Hero instantly
    document.querySelectorAll("#hero .reveal").forEach(el => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ====== Smooth Scroll ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ====== Particle Animation (Coding Nodes / Galaxy) ======
function initParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = document.getElementById('hero').offsetHeight;

    let fontSize = window.innerWidth > 768 ? 16 : 12;
    let columns = Math.floor(width / fontSize);
    let drops = [];

    // Initialize drops
    for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100;
    }

    const characters = '01{}[]/<>?;:!@#$%^&*()_+-=';

    // Resize handler
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = document.getElementById('hero').offsetHeight;
        fontSize = window.innerWidth > 768 ? 16 : 12;
        const newColumns = Math.floor(width / fontSize);
        if (newColumns > columns) {
            for (let x = columns; x < newColumns; x++) drops[x] = Math.random() * -100;
        }
        columns = newColumns;
    });

    function animateMatrix() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < drops.length; i++) {
            // Draw a trail for each drop
            const trailLength = 12;
            for (let j = 0; j < trailLength; j++) {
                const textY = (drops[i] - j) * fontSize;
                if (textY < 0 || textY > height + fontSize) continue;

                const char = characters.charAt(Math.floor(Math.random() * characters.length));

                const alpha = 1 - (j / trailLength);
                if (j === 0) {
                    ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.3})`;
                } else {
                    ctx.fillStyle = `rgba(96, 165, 250, ${alpha * 0.5})`;
                }

                ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
                ctx.textAlign = 'center';
                ctx.fillText(char, i * fontSize + fontSize / 2, textY);
            }

            if (drops[i] * fontSize > height && Math.random() > 0.98) {
                drops[i] = 0;
            }
            drops[i] += 0.8; // Falling speed
        }
        requestAnimationFrame(animateMatrix);
    }

    animateMatrix();
}
