// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize contact components
    initContactMethods();
    initQRModal();
    initQuickContactForm();
    initFloatingIcons();
    initMapInteractions();
});

// Contact Methods Interactions
function initContactMethods() {
    const contactBtns = document.querySelectorAll('.contact-btn');

    contactBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const method = btn.dataset.method;
            handleContactMethod(method, btn);
        });
    });
}

function handleContactMethod(method, button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="btn-text">Opening...</span>';
    button.disabled = true;

    // Add click animation
    button.style.animation = 'pulse 0.5s ease-out';

    setTimeout(() => {
        button.style.animation = '';
    }, 500);

    switch (method) {
        case 'email':
            handleEmailContact();
            break;
        case 'whatsapp':
            handleWhatsAppContact();
            break;
        case 'instagram':
            handleInstagramContact();
            break;
        case 'phone':
            handlePhoneContact();
            break;
    }

    // Reset button after a delay
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

function handleEmailContact() {
    const subject = 'Photography Inquiry - Neo-Premium Lens';
    const body = `Hi Neo-Premium Lens Team,

I'm interested in your photography services and would like to discuss my project.

Please let me know your availability for a consultation.

Best regards,
[Your Name]`;

    const mailtoUrl = `mailto:hello@neopremiumlens.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    showNotification('Opening email client...', 'info');
}

function handleWhatsAppContact() {
    const message = `Hi! I'm interested in your photography services and would like to discuss my project. Are you available for a consultation?`;
    const phoneNumber = '+1234567890'; // Replace with actual WhatsApp business number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
    showNotification('Opening WhatsApp...', 'info');
}

function handleInstagramContact() {
    const instagramUrl = 'https://instagram.com/neopremiumlens';
    window.open(instagramUrl, '_blank');
    showNotification('Opening Instagram...', 'info');
}

function handlePhoneContact() {
    const phoneNumber = '+1234567890';
    window.location.href = `tel:${phoneNumber}`;
    showNotification('Initiating call...', 'info');
}

// QR Modal Functionality
function initQRModal() {
    const showQRBtn = document.getElementById('showQRBtn');
    const qrModal = document.getElementById('qrModal');
    const qrClose = document.querySelector('.qr-close');
    const qrOverlay = document.querySelector('.qr-overlay');

    showQRBtn.addEventListener('click', () => {
        qrModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    });

    qrClose.addEventListener('click', closeQRModal);
    qrOverlay.addEventListener('click', closeQRModal);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && qrModal.classList.contains('show')) {
            closeQRModal();
        }
    });
}

function closeQRModal() {
    const qrModal = document.getElementById('qrModal');
    qrModal.classList.remove('show');
    document.body.style.overflow = '';
}

// Copy Contact Info
function copyContactInfo() {
    const contactInfo = `Neo-Premium Lens Studio
123 Photography Avenue
New York, NY 10001
Phone: +1 (234) 567-8900
Email: hello@neopremiumlens.com
Instagram: @neopremiumlens`;

    navigator.clipboard.writeText(contactInfo).then(() => {
        showNotification('Contact information copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy contact information.', 'error');
    });
}

// Share Contact
function shareContact() {
    const contactInfo = {
        title: 'Neo-Premium Lens Contact Information',
        text: 'Contact details for Neo-Premium Lens Photography Studio',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(contactInfo).then(() => {
            showNotification('Contact information shared!', 'success');
        }).catch(() => {
            showNotification('Failed to share contact information.', 'error');
        });
    } else {
        copyContactInfo();
    }
}

// Quick Contact Form
function initQuickContactForm() {
    const form = document.getElementById('quickContactForm');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Basic validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Submit form
        const submitBtn = document.querySelector('.submit-quick-btn');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<span class="btn-text">Sending...</span>';
        submitBtn.disabled = true;

        try {
            // Simulate form submission (replace with actual API call)
            await new Promise(resolve => setTimeout(resolve, 2000));

            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');

            // Reset form
            form.reset();

        } catch (error) {
            console.error('Form submission error:', error);
            showNotification('Failed to send message. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Floating Icons Animation
function initFloatingIcons() {
    const floatingContainer = document.createElement('div');
    floatingContainer.className = 'floating-icons';

    // Create floating icons
    const icons = ['📷', '💎', '✨', '🎨', '🌟'];
    icons.forEach((icon, index) => {
        const floatingIcon = document.createElement('div');
        floatingIcon.className = 'floating-icon';
        floatingIcon.textContent = icon;
        floatingIcon.style.fontSize = Math.random() * 20 + 20 + 'px';
        floatingIcon.style.animationDelay = index * 2 + 's';
        floatingIcon.style.animationDuration = (Math.random() * 10 + 20) + 's';
        floatingContainer.appendChild(floatingIcon);
    });

    document.body.appendChild(floatingContainer);
}

// Map Interactions
function initMapInteractions() {
    const directionsBtn = document.querySelector('.directions-btn');

    directionsBtn.addEventListener('click', () => {
        const address = '123 Photography Avenue, New York, NY 10001';
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

        window.open(mapsUrl, '_blank');
        showNotification('Opening Google Maps...', 'info');
    });
}

// Contact Card Hover Effects
document.addEventListener('DOMContentLoaded', () => {
    const contactCards = document.querySelectorAll('.contact-card');

    contactCards.forEach(card => {
        // 3D tilt effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -5;
            const rotateY = (x - centerX) / centerX * 5;

            card.style.transform = `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
        });

        // Pulse effect on contact links
        const contactLink = card.querySelector('.contact-link');
        if (contactLink) {
            contactLink.addEventListener('mouseenter', () => {
                contactLink.style.animation = 'pulse 1s infinite';
            });

            contactLink.addEventListener('mouseleave', () => {
                contactLink.style.animation = '';
            });
        }
    });
});

// Social Links Animation
document.addEventListener('DOMContentLoaded', () => {
    const socialLinks = document.querySelectorAll('.social-link');

    socialLinks.forEach((link, index) => {
        link.style.animationDelay = index * 0.1 + 's';
        link.classList.add('animate-in');
    });
});

// Notification System (reused from other pages)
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

// Add CSS for additional animations
const style = document.createElement('style');
style.textContent = `
    .contact-card.animate-in .card-icon {
        animation: bounceIn 0.6s ease-out;
    }

    .social-link.animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
    }

    @keyframes bounceIn {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { transform: scale(1); opacity: 1; }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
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
