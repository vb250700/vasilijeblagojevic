
// Data Constants
const PROJECTS = [
       {
      id: '4',
      title: 'Replai - Royal Match Clients',
      category: 'Content Production',
      image: 'assets/royal-match-thumb.jpg',
      video: 'assets/royal-match.m4v',
      isPortrait: true,
      gallery: [
        'assets/royal-match-screen1.jpg',
        'assets/29821.png'
      ],
      description: 'During my time at Replai, I delivered 100+ mobile videos, taking them from a concept brief to a finished cinematic. My work involved modeling the environments, animating the characters through various gameplay scenarios, and handling the final rendering. After being promoted to Team Lead, my focus shifted to overseeing the production pipeline and guiding creators.',
      software: ['Blender', 'Maya', 'After Effects'],
      year: '2024 - 2025'
    },
    {
      id: '1',
      title: 'Medical Examination Table',
      category: 'Hard Surface - Brewer',
      image: 'assets/table1.png',
      video: 'assets/table-animation1.mp4',
      gallery: [
        'assets/table1.png',
        'assets/Assist-3.jpeg',
        'assets/Assist-2.jpeg',
        'assets/Assist-6.jpeg'
      ],
      description: 'Product visualization of an adjustable medical examination table for website showcase. Showcasing accurate mechanical rigging and leather/plastic material modeling. Rendered in multiple states to demonstrate functionality.',
      software: ['Blender', 'Substance Painter'],
      year: '2024'
    },
    {
      id: '6',
      title: 'Medical Stool',
      category: 'Hard Surface - Brewer',
      image: 'assets/chair7.png',
      gallery: [
        'assets/chair1.png',
        'assets/chair2.png',
        'assets/chair4.png',
        'assets/chair5.png',
        'assets/chair6.jpeg'
      ],
      description: 'Visualization of a pneumatic medical stool for website showcase. Detailed attention to the chrome finish  wheels, and leather seat stitching.',
      software: ['Blender', 'Cycles'],
      year: '2024'
    },
    {
      id: '8',
      title: '3D Cloth modeling',
      category: '3D Cloth modeling',
      image: 'assets/pants_shirt.png',
      isPortrait: true,
      gallery: [
        'assets/pants_shirt.png',
        'assets/pants1.png',
        'assets/shirt.png',
        'assets/shirt1.png'
      ],
      description: 'Digital clothing created from 2D patterns to form realistic 3D models. The focus was on the natural look of the fabric, with scenes created to highlight the details of each piece.',
      software: ['Marvelous Designer', 'Blender' ],
      year: '2025'
    },

    {
      id: '3',
      title: 'Character Animations',
      category: 'Animation',
      image: 'assets/animation-thumb.jpg',
      video: 'assets/animation-reel.mp4',
      description: 'Showcasing exploration into realistic body mechanics. My goal was to move beyond basic animation and find the weight in every action. I focused on parkour traversal making the timing of landings and conducted several studies on how weight shifts during complex movements. To round it out, I tackled the coordination of basketball dribbling to see how it could blend with athletic locomotion and realistic prop interaction.',
      software: ['Maya'],
      year: '2024'
    }
];
  
// State
let currentFilter = 'All';

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const filtersContainer = document.getElementById('filters-container');
const projectsGrid = document.getElementById('projects-grid');
const yearSpan = document.getElementById('year');
const emailCopyLink = document.getElementById('email-copy-link');

// Modal Elements
const modal = document.getElementById('project-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalMediaContainer = document.getElementById('modal-media-container');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');
const modalDescription = document.getElementById('modal-description');
const modalYear = document.getElementById('modal-year');
const modalSoftware = document.getElementById('modal-software');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
    renderFilters();
    renderProjects();
    setupEventListeners();
});

function setupEventListeners() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.remove('bg-transparent', 'py-6');
            navbar.classList.add('bg-white/90', 'backdrop-blur-md', 'border-b', 'border-neutral-100', 'py-4', 'shadow-sm');
        } else {
            navbar.classList.add('bg-transparent', 'py-6');
            navbar.classList.remove('bg-white/90', 'backdrop-blur-md', 'border-b', 'border-neutral-100', 'py-4', 'shadow-sm');
        }
    }, { passive: true });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.innerHTML = mobileMenu.classList.contains('hidden') ? '<i data-lucide="menu"></i>' : '<i data-lucide="x"></i>';
        lucide.createIcons();
    });

    if (emailCopyLink) {
        emailCopyLink.addEventListener('click', (e) => {
            e.preventDefault();
            const email = 'blagojevic.vasilije@gmail.com';
            const tooltip = document.getElementById('email-copy-tooltip');
            const emailText = document.getElementById('email-text');
            const emailIcon = document.getElementById('email-icon');
            
            navigator.clipboard.writeText(email).then(() => {
                if (tooltip) tooltip.classList.add('opacity-100');
                const originalText = emailText.textContent;
                emailText.textContent = 'Copied to Clipboard!';
                emailIcon.setAttribute('data-lucide', 'check');
                lucide.createIcons();
                
                setTimeout(() => {
                    if (tooltip) tooltip.classList.remove('opacity-100');
                    emailText.textContent = originalText;
                    emailIcon.setAttribute('data-lucide', 'mail');
                    lucide.createIcons();
                }, 2000);
            });
        });
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function renderFilters() {
    const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];
    filtersContainer.innerHTML = categories.map(cat => `
        <button 
            onclick="setFilter('${cat}')"
            class="px-4 py-2 text-sm rounded-full transition-all border ${
                currentFilter === cat 
                ? 'bg-neutral-900 text-white border-neutral-900 font-medium' 
                : 'bg-transparent text-neutral-500 border-transparent hover:text-neutral-900 hover:bg-neutral-50'
            }"
        >
            ${cat}
        </button>
    `).join('');
}

window.setFilter = (cat) => {
    currentFilter = cat;
    renderFilters();
    renderProjects();
};

function renderProjects() {
    const filtered = currentFilter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === currentFilter);

    projectsGrid.innerHTML = filtered.map((project, index) => {
        const isEven = index % 2 === 0;
        const orderText = isEven ? 'lg:order-1' : 'lg:order-2';
        const orderMedia = isEven ? 'lg:order-2' : 'lg:order-1';
        const aspectClass = project.isPortrait ? 'aspect-[9/16] w-full max-w-[280px] mx-auto' : 'aspect-[4/3] w-full';

        const mediaHtml = project.video 
            ? `<video src="${project.video}" poster="${project.image}" autoplay loop muted playsinline class="w-full h-full object-cover"></video>`
            : `<img src="${project.image}" alt="${project.title}" class="w-full h-full object-contain p-4"/>`;

        const tagsHtml = project.software.map(tool => 
            `<span class="px-2.5 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md font-medium border border-neutral-200">${tool}</span>`
        ).join('');

        return `
        <div class="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            <div class="w-full lg:w-7/12 ${orderText} space-y-5">
                <div>
                    <span class="text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2 block">${project.category} — ${project.year}</span>
                    <h3 class="text-2xl md:text-3xl font-bold text-neutral-900 leading-tight">${project.title}</h3>
                </div>
                <p class="text-neutral-600 leading-relaxed font-light text-base md:text-lg">
                    ${project.description}
                </p>
                <div class="flex flex-wrap gap-2 pt-2">
                    ${tagsHtml}
                </div>
                <button onclick="openModal('${project.id}')" class="inline-flex items-center gap-2 text-neutral-900 font-medium hover:text-neutral-600 transition-colors border-b border-neutral-900 hover:border-neutral-600 pb-0.5 mt-2 text-sm">
                    <span>View Project Details</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
            </div>
            <div class="w-full lg:w-4/12 ${orderMedia} ${aspectClass} rounded-xl shadow-lg border border-neutral-100 overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-transform duration-500 bg-neutral-50" onclick="openModal('${project.id}')">
                ${mediaHtml}
            </div>
        </div>
        `;
    }).join('');

    lucide.createIcons();
}

window.modalScroll = (direction) => {
  const container = document.getElementById('modal-scroll-container');
  if (!container) return;
  const width = container.clientWidth;
  const currentX = container.scrollLeft;
  const targetX = direction === 'next' ? currentX + width : currentX - width;
  
  container.scrollTo({
    left: targetX,
    behavior: 'smooth'
  });
};

function initComparisonSlider() {
    const container = document.querySelector('.comparison-container');
    if (!container) return;

    const beforeImg = container.querySelector('.comparison-before');
    const handle = container.querySelector('.comparison-handle');
    const labelBefore = container.querySelector('.label-before');
    const labelAfter = container.querySelector('.label-after');

    const updateSlider = (e) => {
        const rect = container.getBoundingClientRect();
        let x = 'touches' in e ? e.touches[0].clientX : e.clientX;
        let position = ((x - rect.left) / rect.width) * 100;
        position = Math.min(Math.max(position, 0), 100);

        beforeImg.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
        handle.style.left = `${position}%`;

        if (labelBefore) labelBefore.style.opacity = position < 10 ? '0' : '1';
        if (labelAfter) labelAfter.style.opacity = position > 90 ? '0' : '1';
    };

    container.addEventListener('mousemove', updateSlider, { passive: true });
    container.addEventListener('touchmove', updateSlider, { passive: true });
}

window.openModal = (id) => {
    const p = PROJECTS.find(p => p.id === id);
    if (!p) return;

    modalTitle.textContent = p.title;
    modalCategory.textContent = p.category;
    modalDescription.textContent = p.description;
    modalYear.textContent = p.year;
    modalSoftware.innerHTML = p.software.map(s => `<span class="px-3 py-1 bg-neutral-50 text-[10px] font-bold text-neutral-500 rounded uppercase tracking-widest border border-neutral-100">${s}</span>`).join('');

    const descContainer = document.getElementById('modal-description-container');
    if (p.comparison) {
        const hint = document.createElement('p');
        hint.className = "mt-4 text-[10px] text-neutral-400 italic";
        hint.textContent = "* Drag the slider on the preview to compare geometry levels.";
        descContainer.appendChild(hint);
    }

    let items = [];
    const itemClass = p.isPortrait ? "object-contain max-w-[95%] md:max-w-[500px] aspect-[9/16] modal-media-item" : "object-contain w-full h-full modal-media-item";

    if (p.comparison) {
        items.push(`
            <div class="flex-shrink-0 w-full h-full snap-center bg-neutral-900 flex items-center justify-center overflow-hidden">
                <div class="comparison-container modal-media-item">
                    <img src="${p.comparison.after}" class="comparison-img" alt="After" />
                    <img src="${p.comparison.before}" class="comparison-img comparison-before" alt="Before" />
                    <div class="comparison-handle"></div>
                    <div class="comparison-label label-before" style="left: 24px;">${p.comparison.beforeLabel || 'High Poly'}</div>
                    <div class="comparison-label label-after" style="right: 24px;">${p.comparison.afterLabel || 'Low Poly'}</div>
                </div>
            </div>
        `);
    }

    if (p.video) {
        items.push(`<div class="flex-shrink-0 w-full h-full snap-center bg-neutral-900 flex items-center justify-center overflow-hidden">
            <video src="${p.video}" poster="${p.image}" controls autoplay class="${itemClass}"></video>
        </div>`);
    } else if (!p.comparison) {
        items.push(`<div class="flex-shrink-0 w-full h-full snap-center flex items-center justify-center bg-neutral-50 overflow-hidden">
            <img src="${p.image}" class="${itemClass}"/>
        </div>`);
    }

    if (p.gallery) {
        p.gallery.forEach((img, index) => {
            if (p.video || p.comparison || index > 0) {
                items.push(`<div class="flex-shrink-0 w-full h-full snap-center flex items-center justify-center bg-neutral-50 border-l border-neutral-100 overflow-hidden">
                    <img src="${img}" class="${itemClass}"/>
                </div>`);
            }
        });
    }

    modalMediaContainer.innerHTML = `
        <div class="relative w-full h-full flex flex-col group/scroller">
            <div class="flex-1 w-full overflow-hidden relative">
                <div id="modal-scroll-container" class="flex h-full w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide snap-container">
                    ${items.join('')}
                </div>
                ${items.length > 1 ? `
                <button onclick="modalScroll('prev')" class="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 bg-white/90 hover:bg-white shadow-2xl rounded-full text-neutral-950 transition-all transform active:scale-95 border border-neutral-200 backdrop-blur-sm">
                    <i data-lucide="chevron-left" class="w-7 h-7"></i>
                </button>
                <button onclick="modalScroll('next')" class="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 bg-white/90 hover:bg-white shadow-2xl rounded-full text-neutral-950 transition-all transform active:scale-95 border border-neutral-200 backdrop-blur-sm">
                    <i data-lucide="chevron-right" class="w-7 h-7"></i>
                </button>
                ` : ''}
            </div>
            ${items.length > 1 ? `
            <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center">
              <div class="dots-container px-5 py-3 bg-black/20 backdrop-blur-lg rounded-full border border-white/10">
                  <div id="dot-pill" class="dot-pill"></div>
                  ${items.map((_, i) => `<div class="w-2.5 h-2.5 rounded-full bg-white/20"></div>`).join('')}
              </div>
            </div>
            ` : ''}
        </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
    if (p.comparison) initComparisonSlider();

    const scrollContainer = document.getElementById('modal-scroll-container');
    const dotPill = document.getElementById('dot-pill');
    const slideItems = modalMediaContainer.querySelectorAll('.modal-media-item');
    
    // Intersection Observer for slide scaling transitions
    const observerOptions = {
      root: scrollContainer,
      threshold: 0.6
    };

    const slideObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('inactive');
        } else {
          entry.target.classList.add('inactive');
        }
      });
    }, observerOptions);

    slideItems.forEach(item => {
      item.classList.add('inactive');
      slideObserver.observe(item);
    });

    if (scrollContainer && dotPill) {
      let ticking = false;
      const dotSpacing = 12 + 10; // gap + dot width
      const initialOffset = 0;

      scrollContainer.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const progress = scrollContainer.scrollLeft / scrollContainer.clientWidth;
            dotPill.style.transform = `translateX(${progress * dotSpacing}px)`;
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
};

function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    const v = modalMediaContainer.querySelector('video');
    if (v) v.pause();
    const descContainer = document.getElementById('modal-description-container');
    const hint = descContainer.querySelector('p.italic');
    hint ? hint.remove() : null;
}
