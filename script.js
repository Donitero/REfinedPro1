// Search functionality
function searchBuses() {
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const date = document.getElementById('date').value;
    const passengers = document.getElementById('passengers').value;

    if (!from || !to || !date) {
        alert('Please fill in all required fields');
        return;
    }

    // Simulate search result
    alert(`Searching for buses from ${from} to ${to} on ${date} for ${passengers} passenger(s)...`);
    
    // Scroll to popular routes section
    document.getElementById('routes').scrollIntoView({ behavior: 'smooth' });
}

// Book route functionality
function bookRoute(from, to) {
    document.getElementById('modalFrom').value = from;
    document.getElementById('modalTo').value = to;
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
    document.getElementById('bookingForm').reset();
    document.body.style.overflow = 'auto';
}

// Complete booking
function completeBooking(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const seats = document.getElementById('seats').value;
    const from = document.getElementById('modalFrom').value;
    const to = document.getElementById('modalTo').value;

    // Simulate booking confirmation
    alert(`Booking confirmed!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nSeats: ${seats}\nRoute: ${from} → ${to}\n\nYou will receive a confirmation email shortly.`);

    // Reset form and close modal
    document.getElementById('bookingForm').reset();
    closeModal();
}

// Contact Us functionality
function contactUs() {
    const phoneNumber = '254754439887';
    const message = 'Hello BusHub! I would like to inquire about bus bookings.';
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
});

// Add some example animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.feature-card, .route-card, .bus-card, .testimonial-card, .contact-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});
