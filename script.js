const carousel = document.querySelector('.carousel');
let sliders = [];

let slideIndex = 0; // to track current slide index.

const createSlide = () => {
    if (slideIndex >= movies.length) {
        slideIndex = 0;
    }

    // creating DOM element
    let slide = document.createElement('div');
    let imgElement = document.createElement('img');

    // attaching all elements
    imgElement.appendChild(document.createTextNode(''));
    slide.appendChild(imgElement);
    carousel.appendChild(slide);

    // setting up image
    imgElement.src = movies[slideIndex].image;
    slideIndex++;

    // setting elements classname
    slide.className = 'slider';

    sliders.push(slide);

    if (sliders.length) {
        sliders[0].style.marginLeft = `calc(-${100 * (sliders.length - 2)}% - ${10 * (sliders.length - 2)}px)`;
    }
}

for (let i = 0; i < 3; i++) {
    createSlide();
}

setInterval(() => {
    createSlide();
}, 10000);

// 1. Paste this with your other main declarations (like clubsData)
const gdscBackend = {
    // ... all the GDSC backend code you provided ...
  };
  
  // 2. Then in your DOMContentLoaded handler:
  document.addEventListener('DOMContentLoaded', () => {
    // Other initialization code...
    
    // Add these GDSC-specific initializations:
    gdscBackend.init();
    
    const rsvpForm = document.getElementById('rsvpForm');
    if (rsvpForm) {  // Good practice to check if element exists
      rsvpForm.addEventListener('submit', async function(e) {
        // ... the RSVP form handler code you provided ...
      });
    }
    
    // Rest of your existing code...
  });
//side navigation bar
jQuery(document).ready(function () {
    $('.login, .overlay').on('click', function () {
        $('.sidebar').removeClass('active');
        $('.overlay').removeClass('active');
    });

    $('.open-menu').on('click', function (e) {
        e.preventDefault();
        $('.sidebar').addClass('active');
        $('.overlay').addClass('active');
        // close opened sub-menus
        $('.collapse.show').toggleClass('show');
        $('a[aria-expanded=true]').attr('aria-expanded', 'false');
    });
});

// login page
// Get the modal
var modal = document.getElementById('id01');

// close it
if (target == modal) {
    modal.style.display = "none";
}

// DOM Elements
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');
const openMenuBtn = document.querySelector('.open-menu');
const closeMenuBtn = document.querySelector('.close');
const modal = document.getElementById('id01');
const signinBtn = document.querySelector('.signin');


// Mobile detection
const isMobile = window.matchMedia('(max-width: 768px)').matches;

// Carousel functionality
let currentSlide = 0;
const slides = [
  'img/',
  'img/banner/banner2.webp',
  'img/banner/banner3.webp'
];

// Initialize the carousel
function initCarousel() {
  const carousel = document.querySelector('.carousel');
  carousel.innerHTML = `
    <div class="slider" style="background-image: url(${slides[0]})"></div>
    <div class="slider-nav">
      ${slides.map((_, i) => `<span class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></span>`).join('')}
    </div>
  `;
  
  // Add event listeners for dots
  document.querySelectorAll('.slider-dot').forEach(dot => {
    dot.addEventListener('click', function() {
      currentSlide = parseInt(this.getAttribute('data-index'));
      updateCarousel();
    });
  });
  
  // Auto-rotate slides every 5 seconds
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
  }, 5000);
}

function updateCarousel() {
  const slider = document.querySelector('.slider');
  const dots = document.querySelectorAll('.slider-dot');
  
  slider.style.backgroundImage = `url(${slides[currentSlide]})`;
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

// Sidebar toggle functionality
function toggleSidebar() {
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  
  if (isMobile) {
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : 'auto';
  }
}

// Modal functionality
function openModal() {
  modal.style.display = 'block';
  overlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.style.display = 'none';
  overlay.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Login form handling
async function handleLogin(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const loginData = Object.fromEntries(formData.entries());
  
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(loginData)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // Store user token and redirect
      localStorage.setItem('authToken', data.token);
      window.location.href = '/dashboard';
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('An error occurred during login');
  }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  
  openMenuBtn.addEventListener('click', toggleSidebar);
  overlay.addEventListener('click', toggleSidebar);
  signinBtn.addEventListener('click', openModal);
  loginBtn.addEventListener('click', openModal);
  closeMenuBtn.addEventListener('click', closeModal);
  
  // Close modal when clicking outside
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  
  // Initialize clubs with hover effects
  document.querySelectorAll('.movie').forEach(movie => {
    movie.addEventListener('mouseenter', () => {
      movie.querySelector('.card-body').style.opacity = '1';
    });
    
    movie.addEventListener('mouseleave', () => {
      movie.querySelector('.card-body').style.opacity = '0';
    });
  });
  
  // Check if user is logged in
  if (localStorage.getItem('authToken')) {
    updateUserUI();
  }
});

// Update UI based on login status
function updateUserUI() {
  const authToken = localStorage.getItem('authToken');
  if (authToken) {
    document.querySelector('.signin').textContent = 'My Account';
    document.querySelector('.login').textContent = 'Logout';
    document.querySelector('.login').onclick = handleLogout;
    
    // Enable locked features
    document.querySelectorAll('.btn-disabled').forEach(btn => {
      btn.classList.remove('btn-disabled');
      btn.querySelector('.righticon').innerHTML = '<ion-icon name="chevron-forward-outline"></ion-icon>';
    });
  }
}

// Logout functionality
function handleLogout() {
  localStorage.removeItem('authToken');
  window.location.reload();
}

// Responsive adjustments
function handleResize() {
  if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
    toggleSidebar();
  }
}

window.addEventListener('resize', handleResize);

// Event Management System
const events = [
    {
        id: 1,
        title: "OSAME Club Event",
        description: "Join us for an exciting OSAME club event with workshops and networking opportunities.",
        image: "img/osame-event.jpg",
        date: "2024-04-15",
        time: "14:00",
        location: "Main Auditorium",
        rsvps: []
    },
    {
        id: 2,
        title: "OSAME Session",
        description: "Special session on advanced topics in mechanical engineering.",
        image: "img/osame-session.jpg",
        date: "2024-04-20",
        time: "15:30",
        location: "Engineering Block",
        rsvps: []
    }
];

// ===== Only declare currentUser once at the top =====
 // Remove all other declarations of currentUser

// ===== Fix the QRCode initialization =====
// Replace the corrupted line with:
const qrcode = new QRCode(document.getElementById("qrcode"), {
    width: 200,
    height: 200
});

// The rest of your code...

function displayEvents() {
    const eventsContainer = document.getElementById('eventsContainer');
    eventsContainer.innerHTML = '';

    events.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="event-card-content">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <div class="event-info">
                    <p><i class="fas fa-calendar"></i> ${event.date}</p>
                    <p><i class="fas fa-clock"></i> ${event.time}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                </div>
            </div>
        `;
        eventCard.addEventListener('click', () => openEventModal(event));
        eventsContainer.appendChild(eventCard);
    });
}

function openEventModal(event) {
    const modal = document.getElementById('eventModal');
    const modalImage = document.getElementById('modalEventImage');
    const modalTitle = document.getElementById('modalEventTitle');
    const modalDescription = document.getElementById('modalEventDescription');
    const modalDate = document.getElementById('modalEventDate');
    const modalTime = document.getElementById('modalEventTime');
    const modalLocation = document.getElementById('modalEventLocation');
    const rsvpButton = document.getElementById('rsvpButton');
    const qrCodeContainer = document.getElementById('qrCodeContainer');

    modalImage.src = event.image;
    modalTitle.textContent = event.title;
    modalDescription.textContent = event.description;
    modalDate.textContent = event.date;
    modalTime.textContent = event.time;
    modalLocation.textContent = event.location;

    // Update RSVP button state
    if (currentUser) {
        const hasRSVPed = event.rsvps.includes(currentUser.id);
        rsvpButton.textContent = hasRSVPed ? 'Cancel RSVP' : 'RSVP';
        rsvpButton.onclick = () => handleRSVP(event, hasRSVPed);
    } else {
        rsvpButton.textContent = 'Login to RSVP';
        rsvpButton.onclick = () => alert('Please login to RSVP');
    }

    // Hide QR code initially
    qrCodeContainer.style.display = 'none';

    modal.style.display = 'block';
}

function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.style.display = 'none';
}

function handleRSVP(event, hasRSVPed) {
    if (!currentUser) return;

    if (hasRSVPed) {
        event.rsvps = event.rsvps.filter(id => id !== currentUser.id);
    } else {
        event.rsvps.push(currentUser.id);
    }

    // Save RSVPs to localStorage
    localStorage.setItem('eventRSVPs', JSON.stringify(events));
    
    // Update UI
    const rsvpButton = document.getElementById('rsvpButton');
    rsvpButton.textContent = !hasRSVPed ? 'Cancel RSVP' : 'RSVP';
}

function generateQRCode(event) {
    if (!currentUser || !event.rsvps.includes(currentUser.id)) {
        alert('Please RSVP first to generate QR code');
        return;
    }

    const qrData = JSON.stringify({
        eventId: event.id,
        userId: currentUser.id,
        timestamp: new Date().toISOString()
    });

    qrcode.makeCode(qrData);
    document.getElementById('qrCodeContainer').style.display = 'block';
}

// Event Listeners
document.querySelector('.close-modal').addEventListener('click', closeEventModal);
document.getElementById('generateQRButton').addEventListener('click', () => {
    const currentEvent = events.find(e => e.id === parseInt(document.getElementById('modalEventTitle').dataset.eventId));
    if (currentEvent) generateQRCode(currentEvent);
});

// Load saved RSVPs
window.addEventListener('load', () => {
    const savedRSVPs = localStorage.getItem('eventRSVPs');
    if (savedRSVPs) {
        const parsedRSVPs = JSON.parse(savedRSVPs);
        events.forEach(event => {
            const savedEvent = parsedRSVPs.find(e => e.id === event.id);
            if (savedEvent) event.rsvps = savedEvent.rsvps;
        });
    }
    displayEvents();
});

// Sessions and Workshops Data
const sessions = [
    {
        id: 1,
        title: "Android Development Workshop",
        description: "Learn Android app development from scratch with hands-on projects.",
        image: "img/android-workshop.jpg",
        date: "2024-04-18",
        time: "10:00",
        location: "Tech Lab 101",
        type: "workshop",
        rsvps: [],
        attendance: []
    },
    {
        id: 2,
        title: "Cloud Computing Session",
        description: "Deep dive into cloud computing concepts and AWS services.",
        image: "img/cloud-session.jpg",
        date: "2024-04-22",
        time: "14:00",
        location: "Main Auditorium",
        type: "session",
        rsvps: [],
        attendance: []
    }
];

// Display Sessions
function displaySessions() {
    const sessionsContainer = document.getElementById('sessionsContainer');
    sessionsContainer.innerHTML = '';

    sessions.forEach(session => {
        const sessionCard = document.createElement('div');
        sessionCard.className = 'session-card';
        sessionCard.innerHTML = `
            <img src="${session.image}" alt="${session.title}">
            <div class="session-card-content">
                <span class="session-type ${session.type}">${session.type}</span>
                <h3>${session.title}</h3>
                <p>${session.description}</p>
                <div class="session-info">
                    <p><i class="fas fa-calendar"></i> ${session.date}</p>
                    <p><i class="fas fa-clock"></i> ${session.time}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${session.location}</p>
                </div>
            </div>
        `;
        sessionCard.addEventListener('click', () => openSessionModal(session));
        sessionsContainer.appendChild(sessionCard);
    });
}

// Open Session Modal
function openSessionModal(session) {
    const modal = document.getElementById('eventModal');
    const modalImage = document.getElementById('modalEventImage');
    const modalTitle = document.getElementById('modalEventTitle');
    const modalDescription = document.getElementById('modalEventDescription');
    const modalDate = document.getElementById('modalEventDate');
    const modalTime = document.getElementById('modalEventTime');
    const modalLocation = document.getElementById('modalEventLocation');
    const rsvpButton = document.getElementById('rsvpButton');
    const qrCodeContainer = document.getElementById('qrCodeContainer');

    modalImage.src = session.image;
    modalTitle.textContent = session.title;
    modalDescription.textContent = session.description;
    modalDate.textContent = session.date;
    modalTime.textContent = session.time;
    modalLocation.textContent = session.location;

    // Update RSVP button state
    if (currentUser) {
        const hasRSVPed = session.rsvps.includes(currentUser.id);
        rsvpButton.textContent = hasRSVPed ? 'Cancel RSVP' : 'RSVP';
        rsvpButton.onclick = () => handleSessionRSVP(session, hasRSVPed);
    } else {
        rsvpButton.textContent = 'Login to RSVP';
        rsvpButton.onclick = () => alert('Please login to RSVP');
    }

    // Hide QR code initially
    qrCodeContainer.style.display = 'none';

    modal.style.display = 'block';
}

// Handle Session RSVP
function handleSessionRSVP(session, hasRSVPed) {
    if (!currentUser) return;

    if (hasRSVPed) {
        session.rsvps = session.rsvps.filter(id => id !== currentUser.id);
    } else {
        session.rsvps.push(currentUser.id);
    }

    // Save RSVPs to localStorage
    localStorage.setItem('sessionRSVPs', JSON.stringify(sessions));
    
    // Update UI
    const rsvpButton = document.getElementById('rsvpButton');
    rsvpButton.textContent = !hasRSVPed ? 'Cancel RSVP' : 'RSVP';
}

// Generate QR Code for Attendance
function generateQRCode(session) {
    if (!currentUser || !session.rsvps.includes(currentUser.id)) {
        alert('Please RSVP first to generate QR code');
        return;
    }

    const qrData = JSON.stringify({
        sessionId: session.id,
        userId: currentUser.id,
        timestamp: new Date().toISOString()
    });

    qrcode.makeCode(qrData);
    document.getElementById('qrCodeContainer').style.display = 'block';
}

// Handle QR Code Scan
function handleQRScan(qrData) {
    try {
        const data = JSON.parse(qrData);
        const session = sessions.find(s => s.id === data.sessionId);
        
        if (session) {
            if (!session.attendance.includes(data.userId)) {
                session.attendance.push(data.userId);
                localStorage.setItem('sessionAttendance', JSON.stringify(sessions));
                alert('Attendance marked successfully!');
            } else {
                alert('Attendance already marked!');
            }
        }
    } catch (error) {
        console.error('Invalid QR code data:', error);
        alert('Invalid QR code. Please try again.');
    }
}

// Load saved RSVPs and attendance
window.addEventListener('load', () => {
    const savedRSVPs = localStorage.getItem('sessionRSVPs');
    const savedAttendance = localStorage.getItem('sessionAttendance');
    
    if (savedRSVPs) {
        const parsedRSVPs = JSON.parse(savedRSVPs);
        sessions.forEach(session => {
            const savedSession = parsedRSVPs.find(s => s.id === session.id);
            if (savedSession) session.rsvps = savedSession.rsvps;
        });
    }
    
    if (savedAttendance) {
        const parsedAttendance = JSON.parse(savedAttendance);
        sessions.forEach(session => {
            const savedSession = parsedAttendance.find(s => s.id === session.id);
            if (savedSession) session.attendance = savedSession.attendance;
        });
    }
    
    displaySessions();
});

// OSAME Event Data
const osameEvent = {
    id: 'osame-2024',
    title: 'OSAME Club Annual Event',
    description: 'Join us for an exciting day of networking, workshops, and competitions!',
    image: 'img/osame-event.jpg',
    date: 'March 15, 2024',
    time: '10:00 AM - 4:00 PM',
    location: 'University Auditorium',
    rsvps: [],
    attendance: []
};

// Function to handle OSAME event RSVP
function handleOsameRSVP() {
    if (!currentUser) {
        alert('Please log in to RSVP for the event.');
        return;
    }

    const rsvpIndex = osameEvent.rsvps.findIndex(rsvp => rsvp.userId === currentUser.id);
    
    if (rsvpIndex === -1) {
        osameEvent.rsvps.push({
            userId: currentUser.id,
            name: currentUser.name,
            timestamp: new Date().toISOString()
        });
        alert('Successfully RSVPed for the OSAME event!');
    } else {
        osameEvent.rsvps.splice(rsvpIndex, 1);
        alert('RSVP cancelled for the OSAME event.');
    }

    // Save RSVPs to localStorage
    localStorage.setItem('osameEvent', JSON.stringify(osameEvent));
    updateOsameRSVPButton();
}

// Function to update OSAME RSVP button state
function updateOsameRSVPButton() {
    const rsvpBtn = document.querySelector('.osame-event-banner .rsvp-btn');
    if (!rsvpBtn) return;

    if (!currentUser) {
        rsvpBtn.textContent = 'Log in to RSVP';
        rsvpBtn.disabled = true;
    } else {
        const hasRSVPed = osameEvent.rsvps.some(rsvp => rsvp.userId === currentUser.id);
        rsvpBtn.textContent = hasRSVPed ? 'Cancel RSVP' : 'RSVP Now';
        rsvpBtn.disabled = false;
    }
}

// Function to generate QR code for OSAME event
function generateOsameQRCode() {
    if (!currentUser) {
        alert('Please log in to generate QR code.');
        return;
    }

    const hasRSVPed = osameEvent.rsvps.some(rsvp => rsvp.userId === currentUser.id);
    if (!hasRSVPed) {
        alert('Please RSVP first to generate QR code.');
        return;
    }

    const qrData = {
        eventId: osameEvent.id,
        userId: currentUser.id,
        timestamp: new Date().toISOString()
    };

    const qr = qrcode(0, 'M');
    qr.addData(JSON.stringify(qrData));
    qr.make();

    const qrContainer = document.createElement('div');
    qrContainer.className = 'qr-container';
    qrContainer.innerHTML = qr.createImgTag(4);

    // Show QR code in modal
    const modal = document.getElementById('eventModal');
    const qrModal = document.createElement('div');
    qrModal.className = 'modal';
    qrModal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>Your Event QR Code</h2>
            <p>Scan this QR code at the event for attendance</p>
            ${qrContainer.innerHTML}
        </div>
    `;
    document.body.appendChild(qrModal);

    // Close modal when clicking the X
    qrModal.querySelector('.close-modal').onclick = () => {
        qrModal.remove();
    };

    // Close modal when clicking outside
    window.onclick = (event) => {
        if (event.target === qrModal) {
            qrModal.remove();
        }
    };
}

// Load saved OSAME event data
function loadOsameEventData() {
    const savedEvent = localStorage.getItem('osameEvent');
    if (savedEvent) {
        Object.assign(osameEvent, JSON.parse(savedEvent));
    }
    updateOsameRSVPButton();
}

// Initialize OSAME event functionality
document.addEventListener('DOMContentLoaded', () => {
    loadOsameEventData();
    
    // Add event listener for RSVP button
    const rsvpBtn = document.querySelector('.osame-event-banner .rsvp-btn');
    if (rsvpBtn) {
        rsvpBtn.addEventListener('click', handleOsameRSVP);
    }
});

// Update RSVP button state when user logs in/out
function updateUserState() {
    // ... existing code ...
    updateOsameRSVPButton();
}

const clubsData = [
    {
        id: 1,
        name: "GDSC",
        description: "Google Developer Student Clubs are university based community groups for students interested in Google developer technologies. Students from all undergraduate or graduate programs with an interest in growing as a developer are welcome.",
        leader: "Aryan Sinha",
        coLeader: "Priya",
        members: "45",
        rating: "92",
        founded: "2021",
        image: "img/gdsc-logo.png",
        team: [
            { name: "Aryan Sinha", role: "Lead", image: "img/aryan sinha.png" },
            { name: "Priya", role: "Co-Lead", image: "img/team2.jpg" },
            { name: "Aarav", role: "Tech Head", image: "img/team3.jpg" },
            { name: "Neha", role: "Event Manager", image: "img/team4.jpg" }
        ],
        currentEvent: {
            name: "Android Workshop",
            date: "2023-11-15",
            time: "14:00",
            location: "Tech Lab 101",
            description: "Learn Android development basics from industry experts. This workshop will cover fundamentals of Android app development using Kotlin.",
            image: "img/gdsc-event.jpg",
            rsvpList: []
        },
        events: [
            {
                name: "Android Workshop",
                date: "2023-11-15",
                time: "14:00",
                location: "Tech Lab 101",
                description: "Learn Android development basics",
                image: "img/gdsc-event.jpg"
            },
            {
                name: "Cloud Study Jam",
                date: "2023-12-05",
                time: "10:00",
                location: "Computer Lab 2",
                description: "Hands-on workshop on Google Cloud",
                image: "img/cloud-event.jpg"
            }
        ],
        attendance: []
    },
    {
        id: 2,
        name: "NSS",
        description: "National Service Scheme (NSS) is a government-sponsored program that aims to develop students' personality through community service. NSS volunteers work in rural areas, adopted villages, and urban slums for community service.",
        leader: "Rahul",
        coLeader: "Priya",
        members: "60",
        rating: "95",
        founded: "2020",
        image: "img/nss-logo.png",
        team: [
            { name: "Rahul", role: "President", image: "img/team5.jpg" },
            { name: "Priya", role: "Vice President", image: "img/team6.jpg" },
            { name: "Amit", role: "Secretary", image: "img/team7.jpg" },
            { name: "Sneha", role: "Treasurer", image: "img/team8.jpg" }
        ],
        currentEvent: {
            name: "Community Service Day",
            date: "2023-11-20",
            time: "09:00",
            location: "Local Community Center",
            description: "Join us for a day of community service activities including cleaning, teaching, and awareness programs.",
            image: "img/nss-event.jpg",
            rsvpList: []
        },
        events: [
            {
                name: "Community Service Day",
                date: "2023-11-20",
                time: "09:00",
                location: "Local Community Center",
                description: "Community service activities",
                image: "img/nss-event.jpg"
            },
            {
                name: "Blood Donation Camp",
                date: "2023-12-10",
                time: "10:00",
                location: "University Hospital",
                description: "Annual blood donation drive",
                image: "img/blood-donation.jpg"
            }
        ],
        attendance: []
    },
    {
        id: 3,
        name: "Qurians",
        description: "Tech & Innovation Club focused on cutting-edge technologies and innovative solutions. We organize hackathons, workshops and tech talks to foster innovation among students.",
        leader: "Quitana",
        coLeader: "Arjun",
        members: "38",
        rating: "93",
        founded: "2020",
        image: "img/qurians-logo.png",
        team: [
            { name: "Quitana", role: "Lead", image: "img/team9.jpg" },
            { name: "Arjun", role: "Co-Lead", image: "img/team10.jpg" },
            { name: "Riya", role: "Tech Head", image: "img/team11.jpg" },
            { name: "Vedant", role: "Design Head", image: "img/team12.jpg" }
        ],
        currentEvent: {
            name: "AI Hackathon",
            date: "2023-11-20",
            time: "10:00",
            location: "Main Auditorium",
            description: "24-hour hackathon on AI solutions for real-world problems. Teams will compete to build innovative AI applications.",
            image: "img/hackathon-event.jpg",
            rsvpList: []
        },
        events: [
            {
                name: "AI Hackathon",
                date: "2023-11-20",
                time: "10:00",
                location: "Main Auditorium",
                description: "24-hour hackathon on AI solutions",
                image: "img/hackathon-event.jpg"
            },
            {
                name: "Blockchain Workshop",
                date: "2023-12-10",
                time: "15:00",
                location: "Seminar Hall",
                description: "Introduction to blockchain technology",
                image: "img/blockchain-event.jpg"
            }
        ],
        attendance: []
    },
    {
        id: 4,
        name: "Cyber Alchemist",
        description: "Cyber Security Club focused on ethical hacking and security research. We conduct CTF competitions, security workshops and awareness programs.",
        leader: "Alex",
        coLeader: "Zara",
        members: "28",
        rating: "87",
        founded: "2022",
        image: "img/cyber-logo.png",
        team: [
            { name: "Alex", role: "Lead", image: "img/team13.jpg" },
            { name: "Zara", role: "Co-Lead", image: "img/team14.jpg" },
            { name: "Rohan", role: "Security Head", image: "img/team15.jpg" },
            { name: "Ananya", role: "Event Coordinator", image: "img/team16.jpg" }
        ],
        currentEvent: {
            name: "CTF Competition",
            date: "2023-11-25",
            time: "16:00",
            location: "Computer Lab 3",
            description: "Capture The Flag cybersecurity competition with challenges in web security, forensics, cryptography and more.",
            image: "img/ctf-event.jpg",
            rsvpList: []
        },
        events: [
            {
                name: "CTF Competition",
                date: "2023-11-25",
                time: "16:00",
                location: "Computer Lab 3",
                description: "Capture The Flag cybersecurity competition",
                image: "img/ctf-event.jpg"
            },
            {
                name: "Ethical Hacking Workshop",
                date: "2023-12-15",
                time: "13:00",
                location: "Tech Lab 2",
                description: "Learn ethical hacking techniques",
                image: "img/hacking-event.jpg"
            }
        ],
        attendance: []
    }
];
// 👇 Paste this function anywhere in script.js
function showTeam(clubId) {
    const club = clubsData.find(c => c.id === clubId);
    const teamContainer = document.getElementById("team-members"); // 👈 Match HTML id
    
    if (!club || !teamContainer) return;
  
    teamContainer.innerHTML = club.team
      .map(member => `
        <div class="team-card">
          <img src="${member.image}" alt="${member.name}">
          <h3>${member.name}</h3>
          <p>${member.role}</p>
        </div>
      `)
      .join("");
  }
  document.getElementById("show-gdsc-team").addEventListener("click", () => {
    showTeam(1); // Shows GDSC team when button is clicked
  });

  let currentUser = null;
  let users = JSON.parse(localStorage.getItem('clubUsers')) || [];
  let userActivities = JSON.parse(localStorage.getItem('userActivities')) || {};
  
  // DOM Elements
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const userProfile = document.getElementById('userProfile');
  
  // Make sure these elements exist before using them
  if (!loginBtn || !registerBtn || !userProfile) {
      console.error("Critical DOM elements missing!");
      // Handle this error appropriately
  }
// Initialize auth system
function initAuth() {
    updateAuthUI();
    
    // Check if user is already logged in
    const loggedInUserId = localStorage.getItem('loggedInUserId');
    if (loggedInUserId) {
        const user = users.find(u => u.id === loggedInUserId);
        if (user) {
            currentUser = user;
            updateAuthUI();
        }
    }
}

// Update UI based on auth state
function updateAuthUI() {
    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        userProfile.style.display = 'flex';
        usernameDisplay.textContent = currentUser.name;
        userAvatar.src = currentUser.avatar || 'img/default-avatar.jpg';
    } else {
        loginBtn.style.display = 'inline-block';
        registerBtn.style.display = 'inline-block';
        userProfile.style.display = 'none';
    }
}

// Track user activity
function trackUserActivity(type, itemId, itemName) {
    if (!currentUser) return;
    
    if (!userActivities[currentUser.id]) {
        userActivities[currentUser.id] = {
            events: [],
            clubs: [],
            sessions: []
        };
    }
    
    // Add to history if not already there
    const exists = userActivities[currentUser.id][type].some(item => item.id === itemId);
    if (!exists) {
        userActivities[currentUser.id][type].unshift({
            id: itemId,
            name: itemName,
            date: new Date().toISOString()
        });
        
        // Keep only the last 20 items
        if (userActivities[currentUser.id][type].length > 20) {
            userActivities[currentUser.id][type].pop();
        }
        
        localStorage.setItem('userActivities', JSON.stringify(userActivities));
    }
}

// Setup all event listeners
function setupAuthEventListeners() {
    // Login/Register buttons
    loginBtn.addEventListener('click', () => {
        document.getElementById('loginModal').style.display = 'flex';
    });
    
    registerBtn.addEventListener('click', () => {
        document.getElementById('registerModal').style.display = 'flex';
    });
    
    // Close buttons
    document.getElementById('closeLogin').addEventListener('click', () => {
        document.getElementById('loginModal').style.display = 'none';
    });
    
    document.getElementById('closeRegister').addEventListener('click', () => {
        document.getElementById('registerModal').style.display = 'none';
    });
    
    document.getElementById('closeProfile').addEventListener('click', () => {
        document.getElementById('profileModal').style.display = 'none';
    });
    
    // Switch between login/register
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('registerModal').style.display = 'flex';
    });
    
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('registerModal').style.display = 'none';
        document.getElementById('loginModal').style.display = 'flex';
    });
    
    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Find user
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            currentUser = user;
            localStorage.setItem('loggedInUserId', user.id);
            updateAuthUI();
            document.getElementById('loginModal').style.display = 'none';
            document.getElementById('loginForm').reset();
            alert(`Welcome back, ${user.name}!`);
        } else {
            alert('Invalid email or password');
        }
    });
    
    // Registration form
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const userData = {
            id: Date.now().toString(),
            name: document.getElementById('regName').value,
            email: document.getElementById('regEmail').value,
            studentId: document.getElementById('regStudentId').value,
            password: document.getElementById('regPassword').value,
            avatar: 'img/default-avatar.jpg'
        };
        
        // Check if email exists
        if (users.some(u => u.email === userData.email)) {
            alert('Email already registered');
            return;
        }
        
        users.push(userData);
        localStorage.setItem('clubUsers', JSON.stringify(users));
        
        currentUser = userData;
        localStorage.setItem('loggedInUserId', userData.id);
        updateAuthUI();
        document.getElementById('registerModal').style.display = 'none';
        document.getElementById('registerForm').reset();
        alert('Registration successful!');
    });
    
    // User profile click
    userProfile.addEventListener('click', () => {
        if (!currentUser) return;
        
        document.getElementById('profileName').textContent = currentUser.name;
        document.getElementById('profileEmail').textContent = currentUser.email;
        document.getElementById('profileStudentId').textContent = currentUser.studentId;
        document.getElementById('profileAvatar').src = currentUser.avatar;
        
        // Load activities
        const activities = userActivities[currentUser.id] || { events: [], clubs: [], sessions: [] };
        
        document.getElementById('userEventsList').innerHTML = activities.events.map(event => 
            `<li>${event.name} <span>${new Date(event.date).toLocaleDateString()}</span></li>`
        ).join('');
        
        document.getElementById('userClubsList').innerHTML = activities.clubs.map(club => 
            `<li>${club.name} <span>${new Date(club.date).toLocaleDateString()}</span></li>`
        ).join('');
        
        document.getElementById('userSessionsList').innerHTML = activities.sessions.map(session => 
            `<li>${session.name} <span>${new Date(session.date).toLocaleDateString()}</span></li>`
        ).join('');
        
        document.getElementById('profileModal').style.display = 'flex';
    });
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(`${this.dataset.tab}Tab`).classList.add('active');
        });
    });
    
    // Logout
    document.querySelector('.logout-btn').addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('loggedInUserId');
        updateAuthUI();
        document.getElementById('profileModal').style.display = 'none';
        alert('Logged out successfully');
    });
    
    // Track user activity
    document.addEventListener('click', (e) => {
        if (!currentUser) return;
        
        if (e.target.closest('.club-card')) {
            const clubCard = e.target.closest('.club-card');
            const clubId = clubCard.dataset.id;
            const clubName = clubCard.querySelector('h3').textContent;
            trackUserActivity('clubs', clubId, clubName);
        }
        
        if (e.target.closest('.event-image, .session-image')) {
            const card = e.target.closest('.event-card, .session-card');
            const type = card.classList.contains('event-card') ? 'events' : 'sessions';
            const itemName = card.querySelector('h3').textContent;
            const itemId = `${type}-${Date.now()}`;
            
            trackUserActivity(type, itemId, itemName);
        }
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    setupAuthEventListeners();
    
    // Your existing initialization code...
});

console.log('Current users:', users);
console.log('Current activities:', userActivities);