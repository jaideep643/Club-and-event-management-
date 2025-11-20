// RSVP System
function setupRSVP() {
    // RSVP button handlers
    document.querySelectorAll('.rsvp-btn').forEach(btn => {
        btn.addEventListener('click', handleRSVPClick);
    });
    
    // RSVP form submission
    document.getElementById('rsvpForm')?.addEventListener('submit', handleRSVPSubmit);
}

function handleRSVPClick(e) {
    if (!currentUser) {
        alert('Please login to RSVP');
        document.getElementById('loginModal').style.display = 'flex';
        return;
    }
    
    const eventName = e.target.closest('.banner').querySelector('h1').textContent;
    document.getElementById('rsvpEventTitle').textContent = eventName;
    document.getElementById('rsvpOverlay').style.display = 'flex';
}

function handleRSVPSubmit(e) {
    e.preventDefault();
    // RSVP logic here
    alert('RSVP successful!');
    document.getElementById('rsvpOverlay').style.display = 'none';
}

// Initialize RSVP system
document.addEventListener('DOMContentLoaded', setupRSVP);