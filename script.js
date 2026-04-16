import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion/+esm";

try {
    lucide.createIcons();
} catch (e) {
    console.error("Lucide icons failed to load:", e);
}

const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const skills = [
    { name: 'Next.js', icon: 'assets/skill/nextjs-icon.png', category: 'frontend' },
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

function renderSkills() {
    const leftContainer = document.getElementById('skills-left');
    const rightContainer = document.getElementById('skills-right');
    const centerNode = document.querySelector('.skills-center-node');
    if (!leftContainer || !rightContainer || !centerNode) return;

    const leftSkills = [
        { name: 'Next.js', icon: 'assets/skill/nextjs-icon.png' },
        { name: 'React', icon: 'assets/skill/React.png' },
        { name: 'Flutter', icon: 'assets/skill/Flutter.png' },
        { name: 'TypeScript', icon: 'assets/skill/TypeScript.png' },
        { name: 'Tailwind', icon: 'assets/skill/Tailwind CSS.png' },
        { name: 'Vite.js', icon: 'assets/skill/Vite.js.png' },
    ];

    const rightSkills = [
        { name: 'Laravel', icon: 'assets/skill/Laravel.png' },
        { name: 'PHP', icon: 'assets/skill/PHP.png' },
        { name: 'Python', icon: 'assets/skill/Python.png' },
        { name: 'Figma', icon: 'assets/skill/Figma.png' },
        { name: 'Bootstrap', icon: 'assets/skill/Bootstrap.png' },
        { name: 'Vue.js', icon: 'assets/skill/Vue.js.png' },
    ];

    const renderItem = (skill, side) => `
        <div class="skill-node" data-skill="${skill.name}" data-side="${side}">
            <img src="${skill.icon}" alt="${skill.name}" loading="lazy"
                 onerror="this.src='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'">
            <span class="skill-label">${skill.name}</span>
        </div>
    `;

    leftContainer.innerHTML = leftSkills.map(s => renderItem(s, 'left')).join('');
    rightContainer.innerHTML = rightSkills.map(s => renderItem(s, 'right')).join('');

    // Wait for layout then draw
    requestAnimationFrame(() => {
        setTimeout(() => {
            drawConnections();
            startRunningLights();
        }, 200);
    });
}

// Store paths for the running light animation
let connectionPaths = [];
let lightAnimationId = null;

function drawConnections() {
    const svg = document.getElementById('skills-lines');
    const centerNode = document.querySelector('.skills-center-node');
    if (!svg || !centerNode) return;

    // Stop existing animation
    if (lightAnimationId) {
        cancelAnimationFrame(lightAnimationId);
        lightAnimationId = null;
    }

    // Clear old elements (paths + particles), preserve <defs>
    const oldElements = svg.querySelectorAll('.connection-line, .light-particle');
    oldElements.forEach(el => el.remove());
    connectionPaths = [];

    const svgRect = svg.getBoundingClientRect();
    const centerRect = centerNode.getBoundingClientRect();

    const cx = centerRect.left - svgRect.left + centerRect.width / 2;
    const cy = centerRect.top - svgRect.top + centerRect.height / 2;

    const skillNodes = document.querySelectorAll('.skill-node');

    skillNodes.forEach((node, index) => {
        const nodeRect = node.getBoundingClientRect();
        const side = node.dataset.side;

        const nx = nodeRect.left - svgRect.left + nodeRect.width / 2;
        const ny = nodeRect.top - svgRect.top + nodeRect.height / 2;

        // Start from the edge of center node
        const startX = side === 'left'
            ? centerRect.left - svgRect.left
            : centerRect.right - svgRect.left;
        const startY = cy;

        // Dynamic curvature based on distance
        const dist = Math.abs(nx - startX);
        const curvePower = Math.min(dist * 0.45, 90);

        const cp1x = startX + (side === 'left' ? -curvePower : curvePower);
        const cp1y = startY;
        const cp2x = nx + (side === 'left' ? curvePower * 0.6 : -curvePower * 0.6);
        const cp2y = ny;

        const d = `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${nx} ${ny}`;

        // Create path
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("class", "connection-line");
        path.setAttribute("stroke", `url(#line-gradient-${side})`);
        path.id = `line-${node.dataset.skill.replace(/\s+/g, '-')}`;
        svg.appendChild(path);

        // Create light particle (circle with glow)
        const particle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        particle.setAttribute("r", "3");
        particle.setAttribute("fill", "url(#particle-gradient)");
        particle.setAttribute("filter", "url(#glow-particle)");
        particle.setAttribute("class", "light-particle");
        particle.setAttribute("opacity", "0");
        svg.appendChild(particle);

        // Store for animation
        connectionPaths.push({
            path,
            particle,
            totalLength: path.getTotalLength(),
            offset: (index / skillNodes.length) * Math.PI * 2, // stagger
            speed: 0.4 + Math.random() * 0.3, // varied speed
            direction: side === 'left' ? 1 : 1 // both go center->node
        });

        // Hover interactions
        const handleEnter = () => {
            path.classList.add('active');
        };
        const handleLeave = () => {
            path.classList.remove('active');
        };

        node.addEventListener('mouseenter', handleEnter);
        node.addEventListener('mouseleave', handleLeave);
        node.addEventListener('touchstart', handleEnter, { passive: true });
        node.addEventListener('touchend', () => setTimeout(handleLeave, 1500), { passive: true });
    });
}

// Animate running light particles along each path
function startRunningLights() {
    if (connectionPaths.length === 0) return;

    let time = 0;

    function animateParticles() {
        time += 0.008;

        connectionPaths.forEach((item) => {
            const { path, particle, totalLength, offset, speed } = item;

            // Sine wave for smooth back-and-forth, staggered per line
            const progress = (Math.sin(time * speed * 2 + offset) + 1) / 2;
            const point = path.getPointAtLength(progress * totalLength);

            particle.setAttribute("cx", point.x);
            particle.setAttribute("cy", point.y);

            // Fade in/out near endpoints
            const edgeDist = Math.min(progress, 1 - progress);
            const alpha = Math.min(edgeDist * 5, 0.85);
            particle.setAttribute("opacity", alpha);

            // Slightly vary radius for pulse effect
            const r = 2.5 + Math.sin(time * 4 + offset) * 1;
            particle.setAttribute("r", r);
        });

        lightAnimationId = requestAnimationFrame(animateParticles);
    }

    animateParticles();
}

// Debounced resize handler
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        drawConnections();
        startRunningLights();
    }, 150);
});

window.filterSkills = (category) => {
    console.log("Filters disabled in Mind-Map view");
};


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

function initInteractiveUI() {

    document.querySelectorAll(".magnetic").forEach(el => {
        el.addEventListener("mousemove", (e) => {
            if (window.innerWidth < 768) return;
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const maxDist = 15;

            const distX = ((e.clientX - centerX) / (rect.width / 2)) * maxDist;
            const distY = ((e.clientY - centerY) / (rect.height / 2)) * maxDist;

            el.style.transform = `translate(${distX}px, ${distY}px)`;
        });

        el.addEventListener("mouseleave", () => {
            el.style.transform = `translate(0px, 0px)`;
            setTimeout(() => {
                el.style.transform = '';
            }, 300);
        });
    });

}

function initImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.getElementById('closeModal');
    const triggers = document.querySelectorAll('.modal-trigger');

    if (!modal || !modalImg) return;

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const img = trigger.querySelector('img');
            if (img) {
                modalImg.src = img.src;
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    };

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

function init() {
    renderSkills();
    typeRole();
    initInteractiveUI();
    initParticles();
    initImageModal();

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

function initParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = document.getElementById('hero').offsetHeight;

    let fontSize = window.innerWidth > 768 ? 16 : 12;
    let columns = Math.floor(width / fontSize);
    let drops = [];

    for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100;
    }

    const characters = '01{}[]/<>?;:!@#$%^&*()_+-=';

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
            drops[i] += 0.8;
        }
        requestAnimationFrame(animateMatrix);
    }

    animateMatrix();
}
