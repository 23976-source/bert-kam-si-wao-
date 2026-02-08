// Main JavaScript - GPA Calculator Logic
// Contains calculation functions, subject management, and storage

// Grade point values mapping
const GRADE_POINTS = {
    'A': 4.0,
    'B+': 3.5,
    'B': 3.0,
    'C+': 2.5,
    'C': 2.0,
    'D+': 1.5,
    'D': 1.0,
    'F': 0.0
};

// Grade scale for score conversion
const GRADE_SCALE = [
    { min: 80, max: 100, grade: 'A', point: 4.0 },
    { min: 75, max: 79, grade: 'B+', point: 3.5 },
    { min: 70, max: 74, grade: 'B', point: 3.0 },
    { min: 65, max: 69, grade: 'C+', point: 2.5 },
    { min: 60, max: 64, grade: 'C', point: 2.0 },
    { min: 55, max: 59, grade: 'D+', point: 1.5 },
    { min: 50, max: 54, grade: 'D', point: 1.0 },
    { min: 0, max: 49, grade: 'F', point: 0.0 }
];

// Storage keys
const STORAGE_KEY = 'gpa_calculator_subjects';

// ==================================================
// GPA Calculator Functions
// ==================================================

let subjectCounter = 0;

// Initialize GPA Calculator
function initGPACalculator() {
    const container = document.getElementById('subjectsContainer');
    if (!container) return;

    // Load saved subjects or add default row
    const savedSubjects = loadSubjects();
    if (savedSubjects.length > 0) {
        savedSubjects.forEach(subject => addSubjectRow(subject));
    } else {
        addSubjectRow();
    }

    // Event listeners
    document.getElementById('addSubjectBtn')?.addEventListener('click', () => addSubjectRow());
    document.getElementById('resetBtn')?.addEventListener('click', resetCalculator);

    // Auto-calculate on change
    container.addEventListener('input', calculateGPA);
    container.addEventListener('change', calculateGPA);

    // Initial calculation
    calculateGPA();
}

// Add new subject row
function addSubjectRow(data = null) {
    const container = document.getElementById('subjectsContainer');
    if (!container) return;

    subjectCounter++;
    const rowId = `subject-${subjectCounter}`;

    const row = document.createElement('div');
    row.className = 'subject-row';
    row.id = rowId;
    row.innerHTML = `
    <div class="form-group">
      <label class="form-label">ชื่อวิชา</label>
      <input type="text" class="form-control subject-name" placeholder="เช่น คณิตศาสตร์" value="${data?.name || ''}">
    </div>
    <div class="form-group">
      <label class="form-label">เกรด</label>
      <select class="form-control subject-grade">
        <option value="">เลือก</option>
        ${Object.keys(GRADE_POINTS).map(grade =>
        `<option value="${grade}" ${data?.grade === grade ? 'selected' : ''}>${grade}</option>`
    ).join('')}
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">หน่วยกิต</label>
      <select class="form-control subject-credits">
        <option value="">เลือก</option>
        ${[1, 2, 3, 4, 5, 6].map(credit =>
        `<option value="${credit}" ${data?.credits == credit ? 'selected' : ''}>${credit}</option>`
    ).join('')}
      </select>
    </div>
    <button type="button" class="btn-remove" onclick="removeSubjectRow('${rowId}')" title="ลบรายวิชา">
      ✕
    </button>
  `;

    container.appendChild(row);
    saveSubjects();
}

// Remove subject row
function removeSubjectRow(rowId) {
    const row = document.getElementById(rowId);
    if (row) {
        row.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            row.remove();
            calculateGPA();
            saveSubjects();

            // Ensure at least one row exists
            const container = document.getElementById('subjectsContainer');
            if (container && container.children.length === 0) {
                addSubjectRow();
            }
        }, 300);
    }
}

// Calculate GPA
function calculateGPA() {
    const rows = document.querySelectorAll('.subject-row');
    let totalPoints = 0;
    let totalCredits = 0;
    let validSubjects = 0;

    rows.forEach(row => {
        const grade = row.querySelector('.subject-grade')?.value;
        const credits = parseFloat(row.querySelector('.subject-credits')?.value);

        if (grade && credits && GRADE_POINTS.hasOwnProperty(grade)) {
            totalPoints += GRADE_POINTS[grade] * credits;
            totalCredits += credits;
            validSubjects++;
        }
    });

    const gpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;

    // Update display
    const gpaValue = document.getElementById('gpaValue');
    const totalCreditsEl = document.getElementById('totalCredits');
    const totalSubjectsEl = document.getElementById('totalSubjects');
    const totalPointsEl = document.getElementById('totalPoints');

    if (gpaValue) {
        gpaValue.textContent = gpa.toFixed(2);
        gpaValue.parentElement.style.animation = 'none';
        gpaValue.offsetHeight; // Trigger reflow
        gpaValue.parentElement.style.animation = 'pulse 2s ease infinite';
    }
    if (totalCreditsEl) totalCreditsEl.textContent = totalCredits;
    if (totalSubjectsEl) totalSubjectsEl.textContent = validSubjects;
    if (totalPointsEl) totalPointsEl.textContent = totalPoints.toFixed(1);

    // Save to storage
    saveSubjects();
}

// Reset calculator
function resetCalculator() {
    const container = document.getElementById('subjectsContainer');
    if (container) {
        container.innerHTML = '';
        subjectCounter = 0;
        addSubjectRow();
        localStorage.removeItem(STORAGE_KEY);
    }
}

// Save subjects to localStorage
function saveSubjects() {
    const rows = document.querySelectorAll('.subject-row');
    const subjects = [];

    rows.forEach(row => {
        subjects.push({
            name: row.querySelector('.subject-name')?.value || '',
            grade: row.querySelector('.subject-grade')?.value || '',
            credits: row.querySelector('.subject-credits')?.value || ''
        });
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
}

// Load subjects from localStorage
function loadSubjects() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        return [];
    }
}

// ==================================================
// Subject Grade Calculator Functions
// ==================================================

function initSubjectGradeCalculator() {
    const scoreInput = document.getElementById('scoreInput');
    const calculateBtn = document.getElementById('calculateGradeBtn');
    const resetBtn = document.getElementById('resetGradeBtn');

    if (!scoreInput || !calculateBtn) return;

    calculateBtn.addEventListener('click', calculateSubjectGrade);
    resetBtn?.addEventListener('click', resetSubjectGrade);

    scoreInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') calculateSubjectGrade();
    });
}

function calculateSubjectGrade() {
    const scoreInput = document.getElementById('scoreInput');
    const resultSection = document.getElementById('gradeResult');
    const gradeLetter = document.getElementById('gradeLetter');
    const gradePoint = document.getElementById('gradePoint');
    const gradeMessage = document.getElementById('gradeMessage');

    if (!scoreInput || !resultSection) return;

    const score = parseFloat(scoreInput.value);

    if (isNaN(score) || score < 0 || score > 100) {
        alert('กรุณากรอกคะแนนระหว่าง 0-100');
        scoreInput.focus();
        return;
    }

    // Find matching grade
    const result = GRADE_SCALE.find(g => score >= g.min && score <= g.max);

    if (result && gradeLetter && gradePoint) {
        gradeLetter.textContent = result.grade;
        gradePoint.textContent = `${result.point.toFixed(1)} คะแนน`;

        // Set message based on grade
        const messages = {
            'A': '🎉 ยอดเยี่ยม! ผลงานดีมาก',
            'B+': '👏 ดีมาก! ใกล้สมบูรณ์แบบ',
            'B': '👍 ดี! ทำได้ดีมาก',
            'C+': '😊 พอใช้ได้! ยังมีที่พัฒนาได้',
            'C': '📚 ผ่าน! ต้องพยายามเพิ่ม',
            'D+': '⚠️ ต้องปรับปรุง',
            'D': '⚠️ เกือบไม่ผ่าน ต้องพยายามมากขึ้น',
            'F': '❌ ไม่ผ่าน ต้องเรียนใหม่'
        };

        if (gradeMessage) {
            gradeMessage.textContent = messages[result.grade] || '';
        }

        resultSection.classList.remove('hidden');
        resultSection.style.animation = 'fadeInUp 0.5s ease';
    }
}

function resetSubjectGrade() {
    const scoreInput = document.getElementById('scoreInput');
    const resultSection = document.getElementById('gradeResult');

    if (scoreInput) scoreInput.value = '';
    if (resultSection) resultSection.classList.add('hidden');
}

// ==================================================
// Initialize on page load
// ==================================================

document.addEventListener('DOMContentLoaded', () => {
    // Check which page we're on and initialize accordingly
    if (document.getElementById('subjectsContainer')) {
        initGPACalculator();
    }

    if (document.getElementById('scoreInput')) {
        initSubjectGradeCalculator();
    }
});
