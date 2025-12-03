// Portfolio Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize portfolio components
    initPortfolioGrid();
    initCategoryFilters();
    initViewControls();
    initColorFilters();
    initHashtagFilters();
    initLightbox();
    initInfiniteScroll();
    initReels();
    initBeforeAfterSlider();
});

// Portfolio Data and State
let portfolioData = [];
let currentCategory = 'all';
let currentView = 'grid';
let currentColorFilter = 'original';
let currentHashtagFilter = 'all';
let currentPage = 1;
let itemsPerPage = 12;
let isLoading = false;

// Initialize Portfolio Grid
function initPortfolioGrid() {
    console.log('Initializing portfolio grid...');
    loadPortfolioData();
}

async function loadPortfolioData() {
    try {
        // Load data from multiple JSON files
        const categories = ['wedding', 'portrait', 'fashion'];
        const promises = categories.map(category =>
            fetch(`assets/json/${category}.json`).then(res => res.json())
        );

        const results = await Promise.all(promises);
        portfolioData = results.flat();

        console.log('Portfolio data loaded:', portfolioData.length, 'items');

        // Initial render
        renderPortfolioItems();

        // Setup intersection observer for lazy loading
        setupLazyLoading();
    } catch (error) {
        console.error('Error loading portfolio data:', error);

        // Fallback: use hardcoded data
        console.log('Using fallback hardcoded data...');
        portfolioData = [
            {
                "id": 1,
                "title": "Romantic Sunset Ceremony",
                "category": "wedding",
                "image": "assets/images/Wedding1.jpeg",
                "hashtags": ["wedding", "sunset", "romantic", "love"],
                "description": "A beautiful sunset wedding ceremony captured in golden hour light"
            },
            {
                "id": 2,
                "title": "Garden Reception",
                "category": "wedding",
                "image": "assets/images/wedding2.webp",
                "hashtags": ["wedding", "garden", "reception", "elegant"],
                "description": "Intimate garden reception with soft natural lighting"
            },
            {
                "id": 3,
                "title": "Executive Portrait",
                "category": "portrait",
                "image": "assets/images/Wedding3.avif",
                "hashtags": ["portrait", "business", "professional", "corporate"],
                "description": "Professional executive portrait with clean, modern aesthetic"
            },
            {
                "id": 4,
                "title": "Fashion Editorial",
                "category": "fashion",
                "image": "assets/images/Wedding4.avif",
                "hashtags": ["fashion", "editorial", "highfashion", "model"],
                "description": "High-end fashion editorial with dramatic poses and lighting"
            },
            {
                "id": 5,
                "title": "Natural Light Portrait",
                "category": "portrait",
                "image": "assets/images/Wedding5.jpg",
                "hashtags": ["portrait", "naturallight", "studio", "beauty"],
                "description": "Beautiful natural light portrait session in studio environment"
            },
            {
                "id": 6,
                "title": "Street Style",
                "category": "fashion",
                "image": "assets/images/Wedding1.jpeg",
                "hashtags": ["fashion", "streetstyle", "urban", "trendy"],
                "description": "Urban street style fashion photography with natural movement"
            }
        ];

        console.log('Fallback data loaded:', portfolioData.length, 'items');
        renderPortfolioItems();
        setupLazyLoading();
    }
}

function renderPortfolioItems(loadMore = false) {
    const grid = document.getElementById('portfolioGrid');
    const startIndex = loadMore ? (currentPage - 1) * itemsPerPage : 0;
    const endIndex = currentPage * itemsPerPage;

    let filteredData = filterPortfolioData();

    console.log('Rendering portfolio items:', filteredData.length, 'filtered items');

    if (!loadMore) {
        grid.innerHTML = '';
    }

    const itemsToRender = filteredData.slice(startIndex, endIndex);

    console.log('Items to render:', itemsToRender.length);

    itemsToRender.forEach((item, index) => {
        const portfolioItem = createPortfolioItem(item, startIndex + index);
        grid.appendChild(portfolioItem);
    });

    // Trigger animations
    setTimeout(() => {
        animatePortfolioItems();
    }, 100);
}

function createPortfolioItem(item, index) {
    const div = document.createElement('div');
    div.className = 'portfolio-item';
    div.dataset.id = item.id;
    div.dataset.category = item.category;
    div.dataset.hashtags = item.hashtags.join(',');
    div.style.backgroundImage = `url(${item.image})`;
    div.style.animationDelay = `${index * 0.1}s`;

    div.innerHTML = `
        <div class="portfolio-hashtags">
            ${item.hashtags.slice(0, 3).map(tag => `<span class="portfolio-hashtag">#${tag}</span>`).join('')}
        </div>
        <div class="portfolio-overlay">
            <h4>${item.title}</h4>
            <p>${item.description}</p>
        </div>
    `;

    // Add click event for lightbox
    div.addEventListener('click', () => openLightbox(item));

    return div;
}

function filterPortfolioData() {
    return portfolioData.filter(item => {
        const categoryMatch = currentCategory === 'all' || item.category === currentCategory;
        const hashtagMatch = currentHashtagFilter === 'all' || item.hashtags.includes(currentHashtagFilter);
        return categoryMatch && hashtagMatch;
    });
}

function animatePortfolioItems() {
    const items = document.querySelectorAll('.portfolio-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('loaded');
        }, index * 50);
    });
}

// Category Filters
function initCategoryFilters() {
    // Desktop tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            setActiveCategory(category);

            // Update mobile dropdown
            document.getElementById('categorySelect').value = category;
        });
    });

    // Mobile dropdown
    const categorySelect = document.getElementById('categorySelect');
    categorySelect.addEventListener('change', (e) => {
        const category = e.target.value;
        setActiveCategory(category);

        // Update desktop tabs
        categoryTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.category === category);
        });
    });
}

function setActiveCategory(category) {
    currentCategory = category;
    currentPage = 1;

    // Update active states
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });

    // Shuffle animation
    shufflePortfolioItems(() => {
        renderPortfolioItems();
    });
}

// View Controls
function initViewControls() {
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            setActiveView(view);
        });
    });
}

function setActiveView(view) {
    currentView = view;

    // Update active states
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });

    // Update grid classes
    const grid = document.getElementById('portfolioGrid');
    grid.className = `portfolio-grid ${view}-view`;

    // Re-render items with new view
    renderPortfolioItems();
}

// Color Filters
function initColorFilters() {
    const colorFilter = document.getElementById('colorFilter');
    colorFilter.addEventListener('change', (e) => {
        currentColorFilter = e.target.value;
        applyColorFilter();
    });
}

function applyColorFilter() {
    const items = document.querySelectorAll('.portfolio-item');

    items.forEach(item => {
        // Remove existing filters
        item.style.filter = '';

        // Apply new filter
        switch (currentColorFilter) {
            case 'film':
                item.style.filter = 'sepia(0.3) contrast(1.1) brightness(1.1)';
                break;
            case 'pastel':
                item.style.filter = 'saturate(0.8) brightness(1.1)';
                break;
            case 'cinematic':
                item.style.filter = 'contrast(1.2) brightness(0.9) saturate(1.1)';
                break;
            case 'high-contrast':
                item.style.filter = 'contrast(1.5) brightness(0.8)';
                break;
        }
    });
}

// Hashtag Filters
function initHashtagFilters() {
    const hashtags = document.querySelectorAll('.hashtag');
    hashtags.forEach(tag => {
        tag.addEventListener('click', () => {
            const hashtag = tag.dataset.hashtag;
            setActiveHashtag(hashtag);
        });
    });
}

function setActiveHashtag(hashtag) {
    currentHashtagFilter = hashtag;
    currentPage = 1;

    // Update active states
    document.querySelectorAll('.hashtag').forEach(tag => {
        tag.classList.toggle('active', tag.dataset.hashtag === hashtag);
    });

    // Shuffle animation
    shufflePortfolioItems(() => {
        renderPortfolioItems();
    });
}

// Shuffle Animation
function shufflePortfolioItems(callback) {
    const items = document.querySelectorAll('.portfolio-item');

    // Add shuffle animation
    items.forEach(item => {
        item.style.animation = 'shuffle 0.5s ease-out';
    });

    setTimeout(() => {
        items.forEach(item => {
            item.style.animation = '';
        });
        callback();
    }, 500);
}

// Lightbox Functionality
function initLightbox() {
    const lightbox = document.getElementById('lightboxModal');
    const closeBtn = document.querySelector('.lightbox-close');
    const overlay = document.querySelector('.lightbox-overlay');

    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', closeLightbox);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('show')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                navigateLightbox('prev');
                break;
            case 'ArrowRight':
                navigateLightbox('next');
                break;
        }
    });

    // Zoom functionality
    const zoomBtn = document.getElementById('zoomBtn');
    zoomBtn.addEventListener('click', toggleZoom);

    // Download functionality
    const downloadBtn = document.getElementById('downloadBtn');
    downloadBtn.addEventListener('click', downloadImage);

    // Share functionality
    const shareBtn = document.getElementById('shareBtn');
    shareBtn.addEventListener('click', shareImage);

    // Navigation
    document.querySelector('.lightbox-nav.prev').addEventListener('click', () => navigateLightbox('prev'));
    document.querySelector('.lightbox-nav.next').addEventListener('click', () => navigateLightbox('next'));
}

let currentLightboxItem = null;
let currentLightboxIndex = 0;

function openLightbox(item) {
    currentLightboxItem = item;
    currentLightboxIndex = portfolioData.findIndex(i => i.id === item.id);

    const lightbox = document.getElementById('lightboxModal');
    const image = document.getElementById('lightboxImage');
    const title = document.getElementById('lightboxTitle');
    const category = document.getElementById('lightboxCategory');
    const hashtags = document.getElementById('lightboxHashtags');

    image.src = item.image;
    title.textContent = item.title;
    category.textContent = item.category.charAt(0).toUpperCase() + item.category.slice(1);
    hashtags.innerHTML = item.hashtags.map(tag => `<span class="hashtag">#${tag}</span>`).join('');

    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightboxModal');
    lightbox.classList.remove('show');
    document.body.style.overflow = '';

    // Reset zoom
    const image = document.getElementById('lightboxImage');
    image.classList.remove('zoomed');
    image.style.transform = '';
}

function navigateLightbox(direction) {
    const filteredData = filterPortfolioData();
    const currentIndex = filteredData.findIndex(item => item.id === currentLightboxItem.id);

    let newIndex;
    if (direction === 'next') {
        newIndex = (currentIndex + 1) % filteredData.length;
    } else {
        newIndex = currentIndex === 0 ? filteredData.length - 1 : currentIndex - 1;
    }

    openLightbox(filteredData[newIndex]);
}

function toggleZoom() {
    const image = document.getElementById('lightboxImage');
    image.classList.toggle('zoomed');
}

function downloadImage() {
    const link = document.createElement('a');
    link.href = currentLightboxItem.image;
    link.download = `${currentLightboxItem.title}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function shareImage() {
    if (navigator.share) {
        navigator.share({
            title: currentLightboxItem.title,
            text: `Check out this ${currentLightboxItem.category} photo: ${currentLightboxItem.title}`,
            url: window.location.href
        });
    } else {
        // Fallback: copy URL to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
    }
}

// Infinite Scroll
function initInfiniteScroll() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');

    loadMoreBtn.addEventListener('click', loadMoreItems);

    // Intersection Observer for automatic loading
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isLoading) {
                loadMoreItems();
            }
        });
    }, { threshold: 0.1 });

    observer.observe(loadMoreBtn);
}

function loadMoreItems() {
    if (isLoading) return;

    isLoading = true;
    const loadingIndicator = document.getElementById('loadingIndicator');
    loadingIndicator.classList.add('show');

    setTimeout(() => {
        currentPage++;
        renderPortfolioItems(true);
        loadingIndicator.classList.remove('show');
        isLoading = false;

        // Hide load more button if no more items
        const filteredData = filterPortfolioData();
        if (currentPage * itemsPerPage >= filteredData.length) {
            document.getElementById('loadMoreBtn').style.display = 'none';
        }
    }, 1000);
}

// Lazy Loading
function setupLazyLoading() {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item = entry.target;
                // Image is already loaded via background-image
                item.classList.add('loaded');
                imageObserver.unobserve(item);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.portfolio-item').forEach(item => {
        imageObserver.observe(item);
    });
}

// Reels Functionality
function initReels() {
    const reelItems = document.querySelectorAll('.reel-item');

    reelItems.forEach((item, index) => {
        // Double-tap animation
        let tapCount = 0;
        item.addEventListener('click', () => {
            tapCount++;
            if (tapCount === 2) {
                animateDoubleTap(item);
                tapCount = 0;
            }
            setTimeout(() => tapCount = 0, 300);
        });

        // Auto-play simulation (placeholder)
        item.addEventListener('mouseenter', () => {
            item.classList.add('playing');
        });

        item.addEventListener('mouseleave', () => {
            item.classList.remove('playing');
        });
    });
}

function animateDoubleTap(item) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.top = '50%';
    heart.style.left = '50%';
    heart.style.transform = 'translate(-50%, -50%) scale(0)';
    heart.style.fontSize = '3rem';
    heart.style.zIndex = '10';
    heart.style.animation = 'doubleTap 0.6s ease-out';

    item.appendChild(heart);

    setTimeout(() => {
        item.removeChild(heart);
    }, 600);
}

// Before/After Slider
function initBeforeAfterSlider() {
    const slider = document.querySelector('.comparison-slider');
    const handle = document.querySelector('.slider-handle');
    let isDragging = false;

    function moveSlider(e) {
        if (!isDragging) return;

        const rect = slider.getBoundingClientRect();
        let x = e.clientX - rect.left;

        // Constrain to slider bounds
        x = Math.max(0, Math.min(x, rect.width));

        const percentage = (x / rect.width) * 100;
        handle.style.left = `${percentage}%`;
        document.querySelector('.after-image').style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
    }

    handle.addEventListener('mousedown', () => {
        isDragging = true;
        document.body.style.cursor = 'ew-resize';
    });

    document.addEventListener('mousemove', moveSlider);

    document.addEventListener('mouseup', () => {
        isDragging = false;
        document.body.style.cursor = '';
    });

    // Touch support
    handle.addEventListener('touchstart', (e) => {
        isDragging = true;
        e.preventDefault();
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const touch = e.touches[0];
        moveSlider(touch);
        e.preventDefault();
    });

    document.addEventListener('touchend', () => {
        isDragging = false;
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes shuffle {
        0% { transform: scale(1) rotate(0deg); }
        25% { transform: scale(1.1) rotate(5deg); }
        50% { transform: scale(0.9) rotate(-5deg); }
        75% { transform: scale(1.05) rotate(2deg); }
        100% { transform: scale(1) rotate(0deg); }
    }

    @keyframes doubleTap {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
        100% { transform: translate(-50%, -100%) scale(1); opacity: 0; }
    }

    .reel-item.playing .play-button {
        opacity: 0;
    }

    .reel-item.playing::after {
        content: '';
        position: absolute;
        top: 10px;
        right: 10px;
        width: 8px;
        height: 8px;
        background: #ff0000;
        border-radius: 50%;
        animation: pulse 1s infinite;
    }

    @keyframes pulse {
        0% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.2); opacity: 0.7; }
        100% { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Responsive adjustments
function handleResize() {
    // Adjust items per page based on screen size
    if (window.innerWidth < 768) {
        itemsPerPage = 8;
    } else if (window.innerWidth < 1200) {
        itemsPerPage = 10;
    } else {
        itemsPerPage = 12;
    }
}

window.addEventListener('resize', handleResize);
handleResize();
