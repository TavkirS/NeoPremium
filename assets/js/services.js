// Services Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize services components
    initServiceCards();
    initInquiryCart();
    initInquiryModal();
    initAddons();
    initServiceAnimations();
});

// Service Cart Management
let inquiryCart = [];
const maxCartItems = 5;

// Initialize Service Cards
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        // 3D Tilt Effect
        card.addEventListener('mousemove', handleCardTilt);
        card.addEventListener('mouseleave', resetCardTilt);

        // Add to Cart Button
        const addToCartBtn = card.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addServiceToCart(card.dataset.service);
        });

        // Customize Button
        const customizeBtn = card.querySelector('.customize-btn');
        customizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            customizePackage(card.dataset.service);
        });
    });
}

// 3D Card Tilt Effect
function handleCardTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / centerY * -15;
    const rotateY = (x - centerX) / centerX * 15;

    card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

function resetCardTilt(e) {
    const card = e.currentTarget;
    card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
}

// Add Service to Cart
function addServiceToCart(serviceType) {
    if (inquiryCart.length >= maxCartItems) {
        showNotification('Cart is full! Maximum 5 services allowed.', 'warning');
        return;
    }

    if (inquiryCart.includes(serviceType)) {
        showNotification('Service already in cart!', 'info');
        return;
    }

    inquiryCart.push(serviceType);
    updateCartDisplay();
    animateAddToCart(serviceType);
    showNotification('Service added to inquiry cart!', 'success');
}

// Remove Service from Cart
function removeServiceFromCart(serviceType) {
    inquiryCart = inquiryCart.filter(service => service !== serviceType);
    updateCartDisplay();
    showNotification('Service removed from cart.', 'info');
}

// Update Cart Display
function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartText = document.querySelector('.cart-text');

    cartCount.textContent = inquiryCart.length;

    if (inquiryCart.length > 0) {
        cartText.textContent = `${inquiryCart.length} Service${inquiryCart.length > 1 ? 's' : ''} Selected`;
    } else {
        cartText.textContent = 'Inquiry Cart';
    }

    // Update selected services in modal
    updateSelectedServicesList();
}

// Animate Add to Cart
function animateAddToCart(serviceType) {
    const cartIcon = document.querySelector('.cart-icon');
    const button = document.querySelector(`[data-service="${serviceType}"] .add-to-cart-btn`);

    // Create floating element
    const floatingElement = document.createElement('div');
    floatingElement.textContent = '➕';
    floatingElement.style.cssText = `
        position: fixed;
        font-size: 24px;
        color: var(--gold-accent);
        pointer-events: none;
        z-index: 1000;
        animation: floatToCart 1s ease-out forwards;
    `;

    const buttonRect = button.getBoundingClientRect();
    const cartRect = cartIcon.getBoundingClientRect();

    floatingElement.style.left = buttonRect.left + buttonRect.width / 2 + 'px';
    floatingElement.style.top = buttonRect.top + buttonRect.height / 2 + 'px';

    document.body.appendChild(floatingElement);

    setTimeout(() => {
        document.body.removeChild(floatingElement);
    }, 1000);

    // Pulse cart icon
    cartIcon.style.animation = 'pulse 0.5s ease-out';
    setTimeout(() => {
        cartIcon.style.animation = '';
    }, 500);
}

// Initialize Inquiry Cart
function initInquiryCart() {
    const inquiryCartElement = document.querySelector('.inquiry-cart');

    inquiryCartElement.addEventListener('click', () => {
        if (inquiryCart.length > 0) {
            openInquiryModal();
        } else {
            showNotification('Add some services to your cart first!', 'info');
        }
    });
}

// Initialize Inquiry Modal
function initInquiryModal() {
    const modal = document.getElementById('inquiryModal');
    const closeBtn = document.querySelector('.inquiry-close');
    const cancelBtn = document.getElementById('cancelInquiry');
    const submitBtn = document.getElementById('submitInquiry');

    closeBtn.addEventListener('click', closeInquiryModal);
    cancelBtn.addEventListener('click', closeInquiryModal);

    modal.querySelector('.inquiry-overlay').addEventListener('click', closeInquiryModal);

    submitBtn.addEventListener('click', submitInquiry);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeInquiryModal();
        }
    });
}

// Open Inquiry Modal
function openInquiryModal() {
    const modal = document.getElementById('inquiryModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close Inquiry Modal
function closeInquiryModal() {
    const modal = document.getElementById('inquiryModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

// Update Selected Services List
function updateSelectedServicesList() {
    const servicesList = document.getElementById('selectedServicesList');
    servicesList.innerHTML = '';

    const serviceNames = {
        wedding: 'Wedding Photography',
        portrait: 'Portrait Sessions',
        fashion: 'Fashion Photography',
        event: 'Event Coverage',
        travel: 'Travel Photography',
        commercial: 'Commercial Photography'
    };

    inquiryCart.forEach(service => {
        const serviceTag = document.createElement('div');
        serviceTag.className = 'service-item-tag';
        serviceTag.innerHTML = `
            ${serviceNames[service]}
            <button class="remove-service" data-service="${service}">×</button>
        `;

        servicesList.appendChild(serviceTag);
    });

    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-service').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const service = e.target.dataset.service;
            removeServiceFromCart(service);
        });
    });
}

// Submit Inquiry
function submitInquiry() {
    const formData = {
        name: document.getElementById('inquiryName').value,
        email: document.getElementById('inquiryEmail').value,
        phone: document.getElementById('inquiryPhone').value,
        date: document.getElementById('inquiryDate').value,
        message: document.getElementById('inquiryMessage').value,
        services: inquiryCart
    };

    // Basic validation
    if (!formData.name || !formData.email) {
        showNotification('Please fill in your name and email.', 'error');
        return;
    }

    if (inquiryCart.length === 0) {
        showNotification('Please select at least one service.', 'error');
        return;
    }

    // Simulate form submission
    const submitBtn = document.getElementById('submitInquiry');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification('Inquiry sent successfully! We\'ll contact you soon.', 'success');
        closeInquiryModal();
        resetForm();
        inquiryCart = [];
        updateCartDisplay();

        submitBtn.textContent = 'Send Inquiry';
        submitBtn.disabled = false;
    }, 2000);
}

// Reset Form
function resetForm() {
    document.getElementById('inquiryName').value = '';
    document.getElementById('inquiryEmail').value = '';
    document.getElementById('inquiryPhone').value = '';
    document.getElementById('inquiryDate').value = '';
    document.getElementById('inquiryMessage').value = '';
}

// Customize Package
function customizePackage(serviceType) {
    const serviceNames = {
        wedding: 'Wedding Photography',
        portrait: 'Portrait Sessions',
        fashion: 'Fashion Photography',
        event: 'Event Coverage',
        travel: 'Travel Photography',
        commercial: 'Commercial Photography'
    };

    // Open modal with customization options
    openInquiryModal();
    showNotification(`Customizing ${serviceNames[serviceType]} package...`, 'info');
}

// Initialize Add-ons
function initAddons() {
    const addonBtns = document.querySelectorAll('.addon-btn');

    addonBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const addon = btn.dataset.addon;
            addAddonToCart(addon, btn);
        });
    });
}

function addAddonToCart(addon, button) {
    // Add visual feedback
    button.textContent = 'Added!';
    button.style.background = '#28a745';

    setTimeout(() => {
        button.textContent = 'Add';
        button.style.background = '';
    }, 1500);

    showNotification('Add-on added to your inquiry!', 'success');
}

// Service Animations
function initServiceAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
            }
        });
    }, observerOptions);

    // Observe service cards and addon cards
    document.querySelectorAll('.service-card, .addon-card').forEach(card => {
        observer.observe(card);
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        document.body.removeChild(notification);
    });

    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-text">${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Auto remove
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    return icons[type] || icons.info;
}

// Add CSS for animations and notifications
const style = document.createElement('style');
style.textContent = `
    .service-card.animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }

    .addon-card.animate-in {
        animation: fadeInScale 0.6s ease-out forwards;
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes floatToCart {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--cart-x, 0), var(--cart-y, 0)) scale(0.5);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }

    .notification {
        position: fixed;
        top: 100px;
        right: 30px;
        background: white;
        border-radius: 10px;
        box-shadow: var(--shadow);
        border: 1px solid rgba(0, 0, 0, 0.1);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease-out;
        min-width: 300px;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification.success {
        border-left: 4px solid #28a745;
    }

    .notification.error {
        border-left: 4px solid #dc3545;
    }

    .notification.warning {
        border-left: 4px solid #ffc107;
    }

    .notification.info {
        border-left: 4px solid var(--gold-accent);
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
    }

    .notification-icon {
        font-size: 1.2rem;
    }

    .notification-text {
        color: var(--deep-black);
        font-weight: 500;
    }

    /* Mobile adjustments */
    @media (max-width: 768px) {
        .notification {
            right: 15px;
            min-width: 280px;
        }
    }
`;
document.head.appendChild(style);
