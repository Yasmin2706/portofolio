// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.dropdown');
const currentYear = document.getElementById('current-year');
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');

// Portfolio Elements
const artGrid = document.getElementById('art-grid');
const infographicGrid = document.getElementById('infographic-grid');
const itProjectsGrid = document.getElementById('it-projects-grid');
const achievementsGrid = document.getElementById('achievements-grid');
const timelineContainer = document.getElementById("timeline");

// Modal Elements
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalTags = document.getElementById('modal-tags');
const modalLink = document.getElementById('modal-link');

// ===== Flip Card Animation Logic =====
const flipCard = document.getElementById('flip-card');
let autoFlipInterval = null;
const flipDuration = 5000;

// ===== Filter State =====
let currentFilter = 'all';
let allDigitalArtItems = [];

// ===== DIGITAL ART BATCH SYSTEM =====
let visibleItems = 6;
const LOAD_BATCH = 6;

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {

    initTheme();
    currentYear.textContent = new Date().getFullYear();
    loadPortfolioItems();
    initFilterTabs();

    if (timelineContainer) {
        loadTimelineAchievements();
    }

    initNavigation();
    initAnimations();
    initSkillBars();
    initScrollEffects();

    if (flipCard) {
        startAutoFlip();
        flipCard.addEventListener('click', manualFlip);
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                manualFlip();
            }
        });
    }

    initGraphicDesignFilters();
});

// ================= AUTO FLIP =================
function startAutoFlip() {
    clearAutoFlip();
    if (!flipCard) return;
    
    autoFlipInterval = setInterval(() => {
        flipCard.classList.toggle('flipped');
    }, flipDuration);
}

function clearAutoFlip() {
    if (autoFlipInterval) {
        clearInterval(autoFlipInterval);
        autoFlipInterval = null;
    }
}

// ================= MANUAL FLIP =================
function manualFlip() {
    if (!flipCard) return;
    
    clearAutoFlip();
    flipCard.classList.toggle('flipped');
    
    setTimeout(() => {
        startAutoFlip();
    }, 800);
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

// Navigation Management
function initNavigation() {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    
    dropdowns.forEach(dropdown => {
        const btn = dropdown.querySelector('.dropdown-btn');
        
        btn.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        }
        
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    });
    
    document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
        });
    });
}

// ===== FILTER TABS FOR DIGITAL ART =====
function initFilterTabs() {
    const filterBtns = document.querySelectorAll('#digital-art-filters .filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            filterDigitalArt(filter);
        });
    });
}

function filterDigitalArt(filter) {
    currentFilter = filter;
    visibleItems = LOAD_BATCH; // reset tiap ganti tab

    const items = document.querySelectorAll('#art-grid .portfolio-item');
    let matchCount = 0;

    items.forEach(item => {
        const category = item.dataset.category;

        if (filter === 'all' || category === filter) {
            item.classList.remove('filtered-out');
            matchCount++;
        } else {
            item.classList.add('filtered-out');
            item.style.display = 'none';
        }
    });

    applyShowLimit();
}

function applyShowLimit() {
    const visibleFiltered = document.querySelectorAll(
        '#art-grid .portfolio-item:not(.filtered-out)'
    );

    const totalItems = visibleFiltered.length;

    visibleFiltered.forEach((item, index) => {
        item.style.display = index < visibleItems ? 'block' : 'none';
    });

    const container = document.querySelector('#art-grid-show-more');
    const showMoreBtn = container?.querySelector('.show-more-btn');
    const showLessBtn = container?.querySelector('.show-less-btn');

    if (!container || !showMoreBtn || !showLessBtn) return;

    if (totalItems <= LOAD_BATCH) {
        container.style.display = 'none';
        return;
    }

    container.style.display = 'flex';

    // Kalau sudah expand lebih dari 6 → tampilkan Show Less
    if (visibleItems > LOAD_BATCH) {
        showLessBtn.style.display = 'inline-block';
    } else {
        showLessBtn.style.display = 'none';
    }

    // Kalau semua sudah tampil → sembunyikan Show More
    if (visibleItems >= totalItems) {
        showMoreBtn.style.display = 'none';
    } else {
        showMoreBtn.style.display = 'inline-block';
    }
}

function updateShowMoreForFilter(visibleCount) {
    const showMoreContainer = document.querySelector('#art-grid-show-more');
    if (!showMoreContainer) return;
    
    const showMoreBtn = showMoreContainer.querySelector('.show-more-btn');
    if (!showMoreBtn) return;
    
    // If visible items are 3 or less, hide show more button
    if (visibleCount <= 3) {
        showMoreContainer.style.display = 'none';
        // Remove expanded state if any
        artGrid.classList.remove('expanded');
        artGrid.classList.add('hide-extra');
    } else {
        showMoreContainer.style.display = 'block';
    }
}

function animateFilteredItems() {
    const items = document.querySelectorAll('#art-grid .portfolio-item:not(.filtered-out)');
    
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 80);
    });
}

// ===== FILTER TABS FOR GRAPHIC DESIGN =====
function initGraphicDesignFilters() {
    const filterBtns = document.querySelectorAll('#graphic-design-filters .filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            filterGraphicDesign(filter);
        });
    });
}

function filterGraphicDesign(filter) {
    const items = document.querySelectorAll('#infographic-grid .portfolio-item');

    items.forEach(item => {
        const category = item.dataset.category;

        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// ===== LOAD PORTFOLIO ITEMS =====
function loadPortfolioItems() {

    if (artGrid && portfolioData.digitalArt) {
        allDigitalArtItems = portfolioData.digitalArt;

        portfolioData.digitalArt.forEach(item => {
            const artItem = createPortfolioItem(item, "digital-art");
            artItem.dataset.category = item.category;
            artGrid.appendChild(artItem);
        });

        // Set initial limit to 6 items on first load
        visibleItems = LOAD_BATCH;

        const totalItems = document.querySelectorAll(
            '#art-grid .portfolio-item'
        ).length;

        applyShowLimit();
    }

    if (infographicGrid && portfolioData.graphicDesign) {

        portfolioData.graphicDesign.forEach(item => {
            const designItem = createPortfolioItem(item);
            designItem.dataset.category = item.category;
            infographicGrid.appendChild(designItem);
        });
    }

    if (itProjectsGrid && portfolioData.itProjects) {
        portfolioData.itProjects.forEach(item => {
            itProjectsGrid.appendChild(createProjectItem(item));
        });
    }

    initShowMoreButtons();
}

// Create Portfolio Item
function createPortfolioItem(item, type = "default") {
    const div = document.createElement('div');
    div.className = 'portfolio-item fade-in';
    div.setAttribute('data-id', item.id);
    
    div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="item-info">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </div>
    `;

    // 🔥 DIGITAL ART → klik card = fullscreen
    if (type === "digital-art") {
        div.style.cursor = "zoom-in";

        div.addEventListener("click", () => {
            openFullscreen(item.image);
        });
    }

    // 🔥 DEFAULT → modal (Graphic Design & IT)
    if (type === "default") {
        div.style.cursor = "pointer";
        div.addEventListener("click", () => openModal(item));
    }

    return div;
}

function openFullscreen(imageSrc) {
    const overlay = document.createElement("div");
    overlay.className = "fullscreen-overlay";

    overlay.innerHTML = `
        <img src="${imageSrc}" class="fullscreen-image">
    `;

    overlay.addEventListener("click", () => {
        overlay.remove();
    });

    document.body.appendChild(overlay);
}

// Create Project Item (for IT Projects)
function createProjectItem(item) {
    const div = document.createElement('div');
    div.className = 'project-item fade-in';
    div.setAttribute('data-id', item.id);
    
    div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="item-info">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="item-tags">
                ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            ${item.github ? `<a href="${item.github}" class="btn btn-secondary btn-sm" target="_blank">View Code</a>` : ''}
        </div>
    `;
    
    div.addEventListener('click', () => openModal(item));
    return div;
}

// Initialize Skill Bars Animation
function initSkillBars() {
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = `${width}%`;
                observer.unobserve(progressBar);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillProgressBars.forEach(bar => observer.observe(bar));
}

// Modal Functions
function openModal(item) {
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    
    modalTags.innerHTML = '';
    if (item.tags) {
        item.tags.forEach(tag => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'tag';
            tagSpan.textContent = tag;
            modalTags.appendChild(tagSpan);
        });
    }
    
    if (item.link) {
        modalLink.href = item.link;
        modalLink.style.display = 'inline-flex';
    } else {
        modalLink.style.display = 'none';
    }
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        closeModal();
    }
});

// Initialize Animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Initialize Scroll Effects
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.boxShadow = 'none';
        }
    });
    
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    });
}

// Lazy loading images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.1
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Show More Functionality =====

function initShowMoreButtons() {
    const container = document.querySelector('#art-grid-show-more');
    if (!container) return;

    const showMoreBtn = container.querySelector('.show-more-btn');
    const showLessBtn = container.querySelector('.show-less-btn');

    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            visibleItems += LOAD_BATCH;
            applyShowLimit();
        });
    }

    if (showLessBtn) {
        showLessBtn.addEventListener('click', () => {
            visibleItems = LOAD_BATCH;
            applyShowLimit();

            // Scroll ke atas section
            const section = document.getElementById('digital-art');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

function animateNewItems(container, startIndex) {
    const items = container.querySelectorAll('.portfolio-item:not(.filtered-out), .project-item');
    
    items.forEach((item, index) => {
        if (index >= startIndex) {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, (index - startIndex) * 100);
        }
    });
}

// ===== TIMELINE ACHIEVEMENTS - HORIZONTAL SLIDER =====
function loadTimelineAchievements() {
    if (!timelineContainer) {
        console.error('Timeline container not found!');
        return;
    }
    
    timelineContainer.innerHTML = '';
    
    const years = Object.keys(portfolioData.achievements)
        .sort((a, b) => b - a);
    
    if (years.length === 0) {
        timelineContainer.innerHTML = '<div class="no-achievement"><i class="fas fa-trophy"></i><p>No achievements yet</p></div>';
        return;
    }

    years.forEach((year) => {
        const yearBlock = document.createElement("div");
        yearBlock.classList.add("timeline-year", "fade-in");

        const yearMarker = document.createElement("div");
        yearMarker.classList.add("year-marker");
        yearMarker.innerHTML = `
            <div class="year-circle">
                <span class="year-number">${year}</span>
            </div>
        `;

        yearBlock.appendChild(yearMarker);

        const contentWrapper = document.createElement("div");
        contentWrapper.classList.add("achievement-content");

        const achievements = portfolioData.achievements[year];
        
        if (achievements && achievements.length > 0) {
            const sliderWrapper = document.createElement("div");
            sliderWrapper.classList.add("achievement-slider-wrapper");
            
            const sliderContainer = document.createElement("div");
            sliderContainer.classList.add("achievement-slider-container");
            sliderContainer.id = `slider-${year}`;
            
            achievements.forEach((item, index) => {
                const card = createAchievementCard(item, index);
                sliderContainer.appendChild(card);
            });
            
            sliderWrapper.appendChild(sliderContainer);
            contentWrapper.appendChild(sliderWrapper);
            
            if (achievements.length > 1) {
                const navDiv = document.createElement("div");
                navDiv.classList.add("slider-nav");
                navDiv.innerHTML = `
                    <button class="slider-btn prev-btn" data-year="${year}">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <span class="slide-counter" id="counter-${year}">
                        1/${achievements.length}
                    </span>
                    <button class="slider-btn next-btn" data-year="${year}">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                `;
                contentWrapper.appendChild(navDiv);
                
                const dotsDiv = document.createElement("div");
                dotsDiv.classList.add("slider-dots");
                dotsDiv.id = `dots-${year}`;
                
                achievements.forEach((_, idx) => {
                    const dot = document.createElement("button");
                    dot.classList.add("slider-dot");
                    if (idx === 0) dot.classList.add("active");
                    dot.setAttribute("data-index", idx);
                    dot.setAttribute("data-year", year);
                    dot.addEventListener("click", () => goToSlide(year, idx));
                    dotsDiv.appendChild(dot);
                });
                
                contentWrapper.appendChild(dotsDiv);
            }
        } else {
            const noAchievement = document.createElement("div");
            noAchievement.classList.add("no-achievement");
            noAchievement.innerHTML = `
                <i class="fas fa-trophy"></i>
                <p>No achievements recorded for ${year}</p>
            `;
            contentWrapper.appendChild(noAchievement);
        }

        yearBlock.appendChild(contentWrapper);
        timelineContainer.appendChild(yearBlock);
    });
    
    addSliderEventListeners();
    initImageModal();
}

function createAchievementCard(item, index) {
    const card = document.createElement("div");
    card.classList.add("achievement-card");
    card.setAttribute("data-index", index);
    
    card.innerHTML = `
        <div class="achievement-image-wrapper" data-image="${item.image}" data-title="${item.title}">
            <img src="${item.image}" class="achievement-image" alt="${item.title}" loading="lazy">
            <div class="image-overlay">
                <span class="expand-icon">
                    <i class="fas fa-expand-alt"></i>
                </span>
            </div>
        </div>
        <div class="achievement-details">
            <div class="achievement-header">
                <div class="achievement-icon">
                    <i class="${item.icon}"></i>
                </div>
                <h3 class="achievement-title">${item.title}</h3>
            </div>
            <p class="achievement-description">${item.description}</p>
            <span class="achievement-category">${item.category}</span>
        </div>
    `;
    
    return card;
}

function addSliderEventListeners() {
    document.querySelectorAll('.next-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const year = this.dataset.year;
            nextSlide(year);
        });
    });
    
    document.querySelectorAll('.prev-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const year = this.dataset.year;
            prevSlide(year);
        });
    });
}

function nextSlide(year) {
    const slider = document.getElementById(`slider-${year}`);
    if (!slider) return;
    
    const cards = slider.children;
    const currentIndex = getCurrentSlideIndex(slider);
    
    if (currentIndex < cards.length - 1) {
        goToSlide(year, currentIndex + 1);
    } else {
        goToSlide(year, 0);
    }
}

function prevSlide(year) {
    const slider = document.getElementById(`slider-${year}`);
    if (!slider) return;
    
    const cards = slider.children;
    const currentIndex = getCurrentSlideIndex(slider);
    
    if (currentIndex > 0) {
        goToSlide(year, currentIndex - 1);
    } else {
        goToSlide(year, cards.length - 1);
    }
}

function getCurrentSlideIndex(slider) {
    const transform = slider.style.transform;
    if (!transform) return 0;
    
    const match = transform.match(/-?[\d.]+/g);
    if (match) {
        const translateX = parseFloat(match[0]);
        return Math.round(Math.abs(translateX) / getSlideWidth(slider));
    }
    return 0;
}

function getSlideWidth(slider) {
    if (slider.children.length > 0) {
        const card = slider.children[0];
        const gap = 20;
        return card.offsetWidth + gap;
    }
    return 0;
}

function goToSlide(year, index) {
    const slider = document.getElementById(`slider-${year}`);
    if (!slider) return;
    
    const cards = slider.children;
    if (index < 0) index = 0;
    if (index >= cards.length) index = cards.length - 1;
    
    const cardWidth = cards[0].offsetWidth;
    const gap = 20;
    const translateX = index * (cardWidth + gap);
    
    slider.style.transform = `translateX(-${translateX}px)`;
    
    const counter = document.getElementById(`counter-${year}`);
    if (counter) {
        counter.textContent = `${index + 1}/${cards.length}`;
    }
    
    const dots = document.querySelectorAll(`#dots-${year} .slider-dot`);
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// ===== IMAGE MODAL FOR ACHIEVEMENTS =====
function initImageModal() {
    let imageModal = document.getElementById('achievement-image-modal');
    
    if (!imageModal) {
        imageModal = document.createElement('div');
        imageModal.id = 'achievement-image-modal';
        imageModal.className = 'image-modal';
        imageModal.innerHTML = `
            <div class="image-modal-content">
                <button class="image-modal-close" id="achievement-modal-close">
                    <i class="fas fa-times"></i>
                </button>
                <img src="" alt="" class="image-modal-img" id="achievement-modal-img">
                <div class="modal-caption" id="achievement-modal-caption"></div>
            </div>
        `;
        document.body.appendChild(imageModal);
    }
    
    const modal = document.getElementById('achievement-image-modal');
    const modalImg = document.getElementById('achievement-modal-img');
    const modalCaption = document.getElementById('achievement-modal-caption');
    const closeBtn = document.getElementById('achievement-modal-close');
    
    document.querySelectorAll('.achievement-image-wrapper').forEach(wrapper => {
        wrapper.removeEventListener('click', handleImageClick);
        wrapper.addEventListener('click', handleImageClick);
    });
    
    function handleImageClick(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const img = this.querySelector('.achievement-image');
        const imageSrc = this.dataset.image || img.src;
        const title = this.dataset.title || img.alt;
        
        modalImg.src = imageSrc;
        modalImg.alt = title;
        modalCaption.textContent = title;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeImageModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    if (closeBtn) {
        closeBtn.removeEventListener('click', closeImageModal);
        closeBtn.addEventListener('click', closeImageModal);
    }
    
    modal.removeEventListener('click', closeImageModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeImageModal();
        }
    });
    
    document.removeEventListener('keydown', handleEscapeKey);
    document.addEventListener('keydown', handleEscapeKey);
    
    function handleEscapeKey(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeImageModal();
        }
    }
}

// Re-initialize when new content is loaded
function reinitAchievementModals() {
    initImageModal();
}

// Export functions if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadTimelineAchievements, initImageModal, filterDigitalArt };
}