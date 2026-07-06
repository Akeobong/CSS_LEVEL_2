/**
 * UltraWall 4K - Premium Wallpaper Platform
 * Main JavaScript Application
 */

// ============================================
// Wallpaper Data
// ============================================
const wallpapers = [
    {
        id: 1,
        title: "Naruto Uzumaki - Kurama Mode",
        category: "anime",
        image: "https://kimi-web-img.moonshot.cn/img/4kwallpapers.com/cc5069e45f082c2446ee195b7d1d81656c171743.jpg",
        resolution: "3840x2160",
        size: "2.4 MB",
        views: "12.5k",
        downloads: "8.2k",
        tags: ["naruto", "anime", "kurama", "ninja", "shonen"]
    },
    {
        id: 2,
        title: "Mountain Lake Reflection",
        category: "nature",
        image: "https://kimi-web-img.moonshot.cn/img/wallpapers.com/2ec9ffd05f751b0914d5c55adb3549683da39bfb.jpg",
        resolution: "3840x2160",
        size: "3.1 MB",
        views: "9.8k",
        downloads: "6.5k",
        tags: ["mountain", "lake", "nature", "landscape", "reflection"]
    },
    {
        id: 3,
        title: "Lamborghini Huracan Blue",
        category: "cars",
        image: "https://kimi-web-img.moonshot.cn/img/w0.peakpx.com/ba58c7730d76c5e86b1c421f569215b2bd89a061.jpg",
        resolution: "3840x2160",
        size: "2.8 MB",
        views: "15.2k",
        downloads: "11.3k",
        tags: ["lamborghini", "car", "supercar", "sports car", "blue"]
    },
    {
        id: 4,
        title: "Call of Duty - Modern Warfare",
        category: "gaming",
        image: "https://kimi-web-img.moonshot.cn/img/wallpapercat.com/bc65c4bd6b48a54909fe82d218c33b2f884f112e.jpg",
        resolution: "3840x2160",
        size: "2.2 MB",
        views: "18.7k",
        downloads: "14.1k",
        tags: ["cod", "gaming", "shooter", "soldier", "fps"]
    },
    {
        id: 5,
        title: "Avengers Endgame - Assembly",
        category: "movies",
        image: "https://kimi-web-img.moonshot.cn/img/wallpapers.com/b1d4073c2be6b7198a8f5f739db350785bae90d1.jpg",
        resolution: "3840x2160",
        size: "3.5 MB",
        views: "22.4k",
        downloads: "18.9k",
        tags: ["marvel", "avengers", "iron man", "thor", "superhero"]
    },
    {
        id: 6,
        title: "Circuit Board Technology",
        category: "technology",
        image: "https://kimi-web-img.moonshot.cn/img/images8.alphacoders.com/58827890b0f00d9217b9a3f848f912d6a9321c2d.jpg",
        resolution: "3840x2160",
        size: "1.9 MB",
        views: "7.3k",
        downloads: "4.8k",
        tags: ["tech", "circuit", "cpu", "technology", "digital"]
    },
    {
        id: 7,
        title: "Abstract Black Gold",
        category: "abstract",
        image: "https://kimi-web-img.moonshot.cn/img/4kwallpapers.com/6973e25b359af39dfde8906f09316a873e950640.jpg",
        resolution: "3840x2160",
        size: "1.5 MB",
        views: "8.9k",
        downloads: "6.2k",
        tags: ["abstract", "black", "gold", "3d", "render"]
    },
    {
        id: 8,
        title: "Dark Mode OLED",
        category: "dark",
        image: "https://kimi-web-img.moonshot.cn/img/wallpapershome.com/21312a2d0aec7f07b618e8a5fc2d26ead0a84a63.jpg",
        resolution: "3840x2160",
        size: "1.2 MB",
        views: "25.6k",
        downloads: "21.4k",
        tags: ["dark", "amoled", "black", "oled", "minimal"]
    },
    {
        id: 9,
        title: "Winter Mountain Lake",
        category: "nature",
        image: "https://kimi-web-img.moonshot.cn/img/images.unsplash.com/30d0c2e5500b1c92d37a9b85cbcebfb7c6010bcc",
        resolution: "3840x2160",
        size: "2.9 MB",
        views: "6.7k",
        downloads: "4.3k",
        tags: ["winter", "snow", "mountain", "lake", "cold"]
    },
    {
        id: 10,
        title: "Green Circuit Processor",
        category: "technology",
        image: "https://kimi-web-img.moonshot.cn/img/images6.alphacoders.com/09e4060cb462f98f812a15d543d316ac63dd0c25.jpg",
        resolution: "3840x2160",
        size: "2.1 MB",
        views: "5.4k",
        downloads: "3.2k",
        tags: ["processor", "cpu", "green", "tech", "chip"]
    },
    {
        id: 11,
        title: "Demon Slayer - Tanjiro",
        category: "anime",
        image: "https://kimi-web-img.moonshot.cn/img/4kwallpapers.com/cc5069e45f082c2446ee195b7d1d81656c171743.jpg",
        resolution: "3840x2160",
        size: "2.6 MB",
        views: "19.8k",
        downloads: "15.3k",
        tags: ["demon slayer", "tanjiro", "anime", "katana", "breathing"]
    },
    {
        id: 12,
        title: "Cyberpunk 2077 City",
        category: "gaming",
        image: "https://kimi-web-img.moonshot.cn/img/wallpapercat.com/bc65c4bd6b48a54909fe82d218c33b2f884f112e.jpg",
        resolution: "3840x2160",
        size: "3.8 MB",
        views: "28.4k",
        downloads: "22.1k",
        tags: ["cyberpunk", "neon", "city", "future", "gaming"]
    }
];

// ============================================
// DOM Elements
// ============================================
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const searchInput = document.getElementById('searchInput');
const backToTop = document.getElementById('backToTop');
const modal = document.getElementById('wallpaperModal');
const modalClose = document.getElementById('modalClose');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ============================================
// State
// ============================================
let currentFilter = 'all';
let currentWallpaper = null;
let loadedCount = 8;

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderWallpapers();
    renderLatestWallpapers();
    setupEventListeners();
    setupIntersectionObserver();
});

// ============================================
// Theme Management
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ============================================
// Wallpaper Rendering
// ============================================
function createWallpaperCard(wallpaper) {
    return `
        <div class="wallpaper-card" data-id="${wallpaper.id}" data-category="${wallpaper.category}">
            <div class="wallpaper-image">
                <img src="${wallpaper.image}" alt="${wallpaper.title}" loading="lazy">
                <div class="wallpaper-overlay">
                    <div class="wallpaper-actions">
                        <button class="action-btn view-btn" onclick="openModal(${wallpaper.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn download-btn" onclick="quickDownload(${wallpaper.id})" title="Quick Download">
                            <i class="fas fa-download"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="wallpaper-info">
                <h3 class="wallpaper-title">${wallpaper.title}</h3>
                <div class="wallpaper-meta">
                    <span class="resolution-badge">${wallpaper.resolution}</span>
                    <span><i class="fas fa-download"></i> ${wallpaper.downloads}</span>
                </div>
            </div>
        </div>
    `;
}

function renderWallpapers(filter = 'all') {
    const grid = document.getElementById('trendingGrid');
    const filtered = filter === 'all' 
        ? wallpapers 
        : wallpapers.filter(w => w.category === filter);

    const display = filtered.slice(0, loadedCount);
    grid.innerHTML = display.map(createWallpaperCard).join('');
}

function renderLatestWallpapers() {
    const grid = document.getElementById('latestGrid');
    const latest = [...wallpapers].reverse().slice(0, 4);
    grid.innerHTML = latest.map(createWallpaperCard).join('');
}

function renderRelatedWallpapers(currentId, category) {
    const related = wallpapers
        .filter(w => w.id !== currentId && w.category === category)
        .slice(0, 4);

    const grid = document.getElementById('relatedGrid');
    grid.innerHTML = related.map(w => `
        <div class="related-item" onclick="openModal(${w.id})">
            <img src="${w.image}" alt="${w.title}">
        </div>
    `).join('');
}

// ============================================
// Modal Functions
// ============================================
function openModal(id) {
    currentWallpaper = wallpapers.find(w => w.id === id);
    if (!currentWallpaper) return;

    // Populate modal data
    document.getElementById('modalImage').src = currentWallpaper.image;
    document.getElementById('modalTitle').textContent = currentWallpaper.title;
    document.getElementById('modalResolution').textContent = currentWallpaper.resolution;
    document.getElementById('modalCategory').textContent = capitalize(currentWallpaper.category);
    document.getElementById('modalViews').textContent = currentWallpaper.views + ' views';
    document.getElementById('modalDownloads').textContent = currentWallpaper.downloads + ' downloads';
    document.getElementById('fileSize').textContent = currentWallpaper.size;

    // Populate tags
    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = currentWallpaper.tags.map(tag => 
        `<span class="tag">#${tag}</span>`
    ).join('');

    // Setup download button
    setupDownloadButton();

    // Render related
    renderRelatedWallpapers(currentWallpaper.id, currentWallpaper.category);

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Track view (simulated)
    trackView(id);
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentWallpaper = null;
}

function setupDownloadButton() {
    const downloadBtn = document.getElementById('downloadBtn');
    const resButtons = document.querySelectorAll('.res-btn');

    // Resolution selection
    resButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            resButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateDownloadLink(btn.dataset.res);
        });
    });

    // Initial download link
    updateDownloadLink('4k');
}

function updateDownloadLink(resolution) {
    const downloadBtn = document.getElementById('downloadBtn');
    if (!currentWallpaper) return;

    const filename = `UltraWall-${currentWallpaper.title.replace(/\s+/g, '-')}-${resolution}.jpg`;
    downloadBtn.href = currentWallpaper.image;
    downloadBtn.download = filename;

    // Track download on click
    downloadBtn.onclick = (e) => {
        trackDownload(currentWallpaper.id);
        showToast('Download started! Check your downloads folder.');
    };
}

function quickDownload(id) {
    const wallpaper = wallpapers.find(w => w.id === id);
    if (!wallpaper) return;

    const link = document.createElement('a');
    link.href = wallpaper.image;
    link.download = `UltraWall-${wallpaper.title.replace(/\s+/g, '-')}-4K.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    trackDownload(id);
    showToast('Download started!');
}

// ============================================
// Filter Functions
// ============================================
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            loadedCount = 8;
            renderWallpapers(currentFilter);
        });
    });
}

// ============================================
// Search Functionality
// ============================================
function setupSearch() {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        if (query.length < 2) {
            renderWallpapers(currentFilter);
            return;
        }

        const filtered = wallpapers.filter(w => 
            w.title.toLowerCase().includes(query) ||
            w.tags.some(tag => tag.toLowerCase().includes(query)) ||
            w.category.toLowerCase().includes(query)
        );

        const grid = document.getElementById('trendingGrid');
        grid.innerHTML = filtered.map(createWallpaperCard).join('');
    });
}

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Scroll effects
    window.addEventListener('scroll', handleScroll);

    // Back to top
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Load more
    document.getElementById('loadMoreBtn')?.addEventListener('click', loadMore);

    // Filters
    setupFilters();

    // Search
    setupSearch();

    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thanks for subscribing!');
        e.target.reset();
    });

    // Copy link
    document.getElementById('copyLink')?.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!');
    });

    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            document.getElementById('trending').scrollIntoView({ behavior: 'smooth' });

            // Activate corresponding filter
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.filter === category);
            });
            currentFilter = category;
            renderWallpapers(category);
        });
    });
}

// ============================================
// Scroll Handler
// ============================================
function handleScroll() {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

// ============================================
// Load More
// ============================================
function loadMore() {
    loadedCount += 4;
    renderWallpapers(currentFilter);

    // Hide button if all loaded
    const filtered = currentFilter === 'all' 
        ? wallpapers 
        : wallpapers.filter(w => w.category === currentFilter);

    if (loadedCount >= filtered.length) {
        document.getElementById('loadMoreBtn').style.display = 'none';
    }
}

// ============================================
// Intersection Observer for Animations
// ============================================
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards
    document.querySelectorAll('.wallpaper-card, .category-card, .feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// ============================================
// Toast Notification
// ============================================
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// Analytics / Tracking (Simulated)
// ============================================
function trackView(id) {
    console.log(`View tracked for wallpaper ${id}`);
    // In production: Send to analytics API
}

function trackDownload(id) {
    console.log(`Download tracked for wallpaper ${id}`);
    // Update local count
    const wallpaper = wallpapers.find(w => w.id === id);
    if (wallpaper) {
        const currentDownloads = parseInt(wallpaper.downloads.replace('k', '000'));
        wallpaper.downloads = formatNumber(currentDownloads + 1);
    }
}

// ============================================
// Utilities
// ============================================
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// ============================================
// Service Worker Registration (PWA Ready)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // In production: navigator.serviceWorker.register('/sw.js');
        console.log('PWA Ready: Service Worker support available');
    });
}

// ============================================
// Performance: Lazy Load Images
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}
