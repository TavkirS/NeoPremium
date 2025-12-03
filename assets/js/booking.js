// Booking Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize booking components
    initFormValidation();
    initLivePreview();
    initGeolocation();
    initFormSubmission();
    initDateRestrictions();
    initFAQInteractions();
});

// Form Validation and Live Preview
function initFormValidation() {
    const form = document.getElementById('bookingForm');
    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        input.addEventListener('input', updatePreview);
        input.addEventListener('change', updatePreview);
        input.addEventListener('blur', validateField);
    });
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');

    // Remove existing error messages
    removeFieldError(field);

    // Basic validation
    if (isRequired && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
    }

    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            showFieldError(field, 'Please enter a valid phone number');
            return false;
        }
    }

    // Instagram handle validation
    if (field.id === 'instagram' && value) {
        const instagramRegex = /^[a-zA-Z0-9._]{1,30}$/;
        if (!instagramRegex.test(value)) {
            showFieldError(field, 'Please enter a valid Instagram handle');
            return false;
        }
    }

    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');

    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;

    field.parentNode.appendChild(errorElement);
}

function removeFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Live Preview Functionality
function updatePreview() {
    const formData = getFormData();

    // Update preview elements
    document.getElementById('previewName').textContent = formData.name || '-';
    document.getElementById('previewService').textContent = getServiceDisplayName(formData.shootType) || '-';
    document.getElementById('previewDate').textContent = formatDate(formData.shootDate) || '-';
    document.getElementById('previewTime').textContent = getTimeDisplayName(formData.shootTime) || '-';
    document.getElementById('previewLocation').textContent = formData.location || '-';
    document.getElementById('previewContact').textContent = formData.email || formData.phone || '-';

    // Enable/disable action buttons
    const hasRequiredData = formData.name && formData.shootType && formData.shootDate && formData.location;
    document.getElementById('whatsappBtn').disabled = !hasRequiredData;
    document.getElementById('emailBtn').disabled = !hasRequiredData;
}

function getFormData() {
    const form = document.getElementById('bookingForm');
    const formData = new FormData(form);

    return {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        instagram: formData.get('instagram'),
        shootType: formData.get('shootType'),
        shootDate: formData.get('shootDate'),
        shootTime: formData.get('shootTime'),
        location: formData.get('location'),
        occasion: formData.get('occasion'),
        requirements: formData.get('requirements'),
        budget: formData.get('budget'),
        newsletter: formData.get('newsletter') === 'on'
    };
}

function getServiceDisplayName(serviceType) {
    const services = {
        wedding: 'Wedding Photography',
        portrait: 'Portrait Session',
        fashion: 'Fashion Shoot',
        event: 'Event Coverage',
        travel: 'Travel Photography',
        commercial: 'Commercial/Product',
        maternity: 'Maternity Session',
        family: 'Family Portraits',
        graduation: 'Graduation Shoot',
        other: 'Custom Session'
    };
    return services[serviceType] || serviceType;
}

function getTimeDisplayName(timeType) {
    const times = {
        morning: 'Morning (8AM - 12PM)',
        afternoon: 'Afternoon (12PM - 5PM)',
        evening: 'Evening (5PM - 8PM)',
        golden: 'Golden Hour (Sunset)',
        blue: 'Blue Hour (Dusk)'
    };
    return times[timeType] || timeType;
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Geolocation Functionality
function initGeolocation() {
    const locationBtn = document.getElementById('getLocationBtn');
    const locationInput = document.getElementById('location');

    locationBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            showNotification('Geolocation is not supported by your browser', 'error');
            return;
        }

        locationBtn.classList.add('loading');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                getLocationName(latitude, longitude);
            },
            (error) => {
                console.error('Geolocation error:', error);
                showNotification('Unable to get your location. Please enter it manually.', 'error');
                locationBtn.classList.remove('loading');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            }
        );
    });
}

async function getLocationName(lat, lon) {
    try {
        // Using a free geocoding service (you might want to use a paid service for production)
        const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        const data = await response.json();

        const location = [
            data.city,
            data.principalSubdivision,
            data.countryName
        ].filter(Boolean).join(', ');

        document.getElementById('location').value = location;
        updatePreview();
        showNotification('Location detected successfully!', 'success');
    } catch (error) {
        console.error('Reverse geocoding error:', error);
        showNotification('Location detected but unable to get address name.', 'warning');
        document.getElementById('location').value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
        updatePreview();
    } finally {
        document.getElementById('getLocationBtn').classList.remove('loading');
    }
}

// Date Restrictions
function initDateRestrictions() {
    const dateInput = document.getElementById('shootDate');
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 7); // Minimum 1 week from now

    const maxDate = new Date(today);
    maxDate.setFullYear(today.getFullYear() + 1); // Maximum 1 year from now

    dateInput.min = minDate.toISOString().split('T')[0];
    dateInput.max = maxDate.toISOString().split('T')[0];
}

// Form Submission
function initFormSubmission() {
    const form = document.getElementById('bookingForm');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all fields
        const inputs = form.querySelectorAll('input, select, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!validateField({ target: input })) {
                isValid = false;
            }
        });

        if (!isValid) {
            showNotification('Please correct the errors in the form', 'error');
            return;
        }

        // Submit form
        const submitBtn = document.querySelector('.submit-booking-btn');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<span class="btn-text">Sending...</span>';
        submitBtn.disabled = true;

        try {
            // Simulate form submission (replace with actual API call)
            await new Promise(resolve => setTimeout(resolve, 2000));

            showNotification('Booking request sent successfully! We\'ll contact you within 24 hours.', 'success');

            // Reset form
            form.reset();
            updatePreview();

        } catch (error) {
            console.error('Form submission error:', error);
            showNotification('Failed to send booking request. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// WhatsApp and Email Integration
document.getElementById('whatsappBtn').addEventListener('click', () => {
    const formData = getFormData();
    const message = `Hi! I'm interested in booking a ${getServiceDisplayName(formData.shootType)} on ${formatDate(formData.shootDate)} at ${getTimeDisplayName(formData.shootTime)} in ${formData.location}. My name is ${formData.name}.`;
    const phoneNumber = '+1234567890'; // Replace with actual WhatsApp business number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
});

document.getElementById('emailBtn').addEventListener('click', () => {
    const formData = getFormData();
    const subject = `Photography Booking Inquiry - ${getServiceDisplayName(formData.shootType)}`;
    const body = `Hi,

I'm interested in booking a photography session with the following details:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Instagram: ${formData.instagram ? '@' + formData.instagram : 'Not provided'}
Service: ${getServiceDisplayName(formData.shootType)}
Date: ${formatDate(formData.shootDate)}
Time: ${getTimeDisplayName(formData.shootTime)}
Location: ${formData.location}
${formData.occasion ? `Occasion: ${formData.occasion}` : ''}
${formData.requirements ? `Requirements: ${formData.requirements}` : ''}
${formData.budget ? `Budget: ${formData.budget}` : ''}

Looking forward to hearing from you!

Best regards,
${formData.name}`;

    const emailUrl = `mailto:bookings@neopremiumlens.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = emailUrl;
});

// FAQ Interactions
function initFAQInteractions() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            // Simple toggle for FAQ expansion (could be enhanced)
            item.classList.toggle('expanded');
        });
    });
}

// Notification System (similar to services.js)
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

// Add CSS for form validation
const style = document.createElement('style');
style.textContent = `
    .error {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
    }

    .field-error {
        color: #dc3545;
        font-size: 0.8rem;
        margin-top: 0.25rem;
        font-weight: 500;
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

    .faq-item {
        cursor: pointer;
    }

    .faq-item.expanded {
        box-shadow: var(--shadow-gold);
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

// Initialize preview on page load
updatePreview();
