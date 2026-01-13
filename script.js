// --- DATA ---
const courses = [
    { id: 1, code: 'CS201', title: 'Data Structures & Algorithms', type: 'Core', credit: 4 },
    { id: 2, code: 'CS202', title: 'Database Management Systems', type: 'Core', credit: 3 },
    { id: 3, code: 'CS205', title: 'Web Development Basics', type: 'Elective', credit: 3 },
    { id: 4, code: 'MTH201', title: 'Linear Algebra', type: 'Core', credit: 3 },
    { id: 5, code: 'ENG102', title: 'Academic Writing II', type: 'General', credit: 2 },
    { id: 6, code: 'CS208', title: 'Computer Architecture', type: 'Core', credit: 3 },
];

let selectedCredits = 0;

// --- LOGIN LOGIC ---
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-container').classList.remove('hidden');
});

function logout() {
    document.getElementById('app-container').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
}

// --- NAVIGATION LOGIC ---
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
    // Show selected page
    document.getElementById('page-' + pageId).classList.remove('hidden');
    
    // Update Title
    const titles = {
        'dashboard': 'Dashboard',
        'registration': 'Semester Registration',
        'courses': 'Course Selection',
        'profile': 'My Profile'
    };
    document.getElementById('page-title').innerText = titles[pageId];

    // Update Sidebar Active State
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    // Note: In a production app, you would add logic here to highlight the specific active tab
}

// --- COURSE REGISTRATION LOGIC ---
const courseListEl = document.getElementById('course-list');

courses.forEach(course => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><input type="checkbox" class="course-check" data-credit="${course.credit}" onchange="updateCredits()"></td>
        <td><strong>${course.code}</strong></td>
        <td>${course.title}</td>
        <td><span style="font-size:0.8rem; background:#f1f5f9; padding:2px 6px; border-radius:4px;">${course.type}</span></td>
        <td><span class="credit-badge">${course.credit}</span></td>
    `;
    courseListEl.appendChild(row);
});

function updateCredits() {
    let total = 0;
    document.querySelectorAll('.course-check:checked').forEach(checkbox => {
        total += parseInt(checkbox.getAttribute('data-credit'));
    });
    document.getElementById('total-credits').innerText = total;
    
    // Visual validation
    const totalEl = document.getElementById('total-credits');
    if (total > 24) totalEl.style.color = 'var(--danger)';
    else totalEl.style.color = 'var(--primary)';
}

// Initialize Date
const d = new Date();
document.getElementById('current-date').innerText = d.toDateString();