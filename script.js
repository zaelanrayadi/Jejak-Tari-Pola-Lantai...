// ================= DATA SOAL & KUNCI JAWABAN =================
const questionsData = [
    {
        number: 1,
        question: "Pola lantai dalam seni tari adalah ….",
        options: {
            A: "Gerakan tangan penari",
            B: "Formasi atau garis yang dibentuk penari saat menari",
            C: "Iringan musik dalam tarian",
            D: "Ekspresi wajah penari"
        },
        answer: "B"
    },
    {
        number: 2,
        question: "Berikut ini yang termasuk pola lantai garis lurus adalah ….",
        options: {
            A: "Lingkaran",
            B: "Lengkung",
            C: "Horizontal",
            D: "Setengah lingkaran"
        },
        answer: "C"
    },
    {
        number: 3,
        question: "Pola lantai diagonal memiliki arah ….",
        options: {
            A: "Ke samping",
            B: "Ke depan dan belakang secara miring",
            C: "Melingkar",
            D: "Berhadapan"
        },
        answer: "B"
    },
    {
        number: 4,
        question: "Fungsi pola lantai dalam tari adalah ….",
        options: {
            A: "Membuat penari cepat lelah",
            B: "Mengatur posisi dan perpindahan penari",
            C: "Menghilangkan gerakan tari",
            D: "Mengurangi jumlah penari"
        },
        answer: "B"
    },
    {
        number: 5,
        question: "Pola lantai melingkar biasanya membentuk ….",
        options: {
            A: "Garis lurus",
            B: "Garis diagonal",
            C: "Bentuk lingkaran",
            D: "Garis vertikal"
        },
        answer: "C"
    },
    {
        number: 6,
        question: "Level gerak dalam tari dibagi menjadi ….",
        options: {
            A: "Cepat, sedang, lambat",
            B: "Kanan, kiri, tengah",
            C: "Rendah, sedang, tinggi",
            D: "Maju, mundur, samping"
        },
        answer: "C"
    },
    {
        number: 7,
        question: "Contoh gerakan tari dengan level rendah adalah ….",
        options: {
            A: "Berdiri dengan tangan di atas",
            B: "Melompat",
            C: "Jongkok atau duduk",
            D: "Berjalan tegak"
        },
        answer: "C"
    },
    {
        number: 8,
        question: "Gerakan tari dengan level tinggi dapat dilakukan dengan cara ….",
        options: {
            A: "Duduk di lantai",
            B: "Jongkok",
            C: "Membungkuk",
            D: "Melompat"
        },
        answer: "D"
    },
    {
        number: 9,
        question: "Level sedang dalam gerak tari biasanya dilakukan dengan posisi ….",
        options: {
            A: "Berdiri atau bergerak dengan posisi tubuh normal",
            B: "Duduk di lantai",
            C: "Berbaring",
            D: "Melompat setinggi mungkin"
        },
        answer: "A"
    },
    {
        number: 10,
        question: "Menggabungkan pola lantai dan level gerak dalam tari bertujuan untuk ….",
        options: {
            A: "Membuat tarian monoton",
            B: "Membuat tarian lebih bervariasi dan menarik",
            C: "Mengurangi keindahan tarian",
            D: "Membuat penari diam di tempat"
        },
        answer: "B"
    }
];

const TOTAL_SECONDS = 60 * 60; // 60 Menit = 3600 detik
let timeRemaining = TOTAL_SECONDS;
let timerInterval = null;
let userAnswers = {};
let isSubmitted = false;

// ================= MULAI KUIS DARI COVER PAGE =================
function startQuiz() {
    const nameInput = document.getElementById('studentName').value.trim();
    document.getElementById('displayStudentName').textContent = nameInput ? `👤 ${nameInput}` : '👤 Peserta Latihan';

    document.getElementById('coverPage').style.display = 'none';
    document.getElementById('quizWrapper').classList.add('active');

    renderQuestions();
    startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================= TIMER 60 MENIT =================
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer() {
    clearInterval(timerInterval);
    timeRemaining = TOTAL_SECONDS;
    updateTimerUI();

    timerInterval = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateTimerUI();
        } else {
            clearInterval(timerInterval);
            finishQuiz(true);
        }
    }, 1000);
}

function updateTimerUI() {
    const timerDisplay = document.getElementById('timerDisplay');
    const timerPill = document.getElementById('timerPill');
    timerDisplay.textContent = formatTime(timeRemaining);

    if (timeRemaining <= 300 && timeRemaining > 0) {
        timerPill.classList.add('warning');
    } else {
        timerPill.classList.remove('warning');
    }
}

// ================= TAMPILKAN SOAL & PILIH JAWABAN =================
function renderQuestions() {
    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';

    questionsData.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'question-card';

        const optionsHtml = Object.entries(item.options).map(([letter, text]) => `
            <button type="button" class="option-btn" id="opt-${index}-${letter}" onclick="selectOption(${index}, '${letter}')">
                <span class="opt-letter">${letter}</span>
                <span>${text}</span>
            </button>
        `).join('');

        card.innerHTML = `
            <div class="question-header">
                <div class="q-number">${item.number}</div>
                <div class="q-text">${item.question}</div>
            </div>
            <div class="options-list" id="options-${index}">
                ${optionsHtml}
            </div>
            <div class="feedback-box" id="feedback-${index}"></div>
        `;

        container.appendChild(card);
    });
}

function selectOption(qIndex, letter) {
    if (isSubmitted) return;

    userAnswers[qIndex] = letter;

    // Tandai pilihan yang aktif
    const buttons = document.querySelectorAll(`#options-${qIndex} .option-btn`);
    buttons.forEach(btn => btn.classList.remove('selected'));
    document.getElementById(`opt-${qIndex}-${letter}`).classList.add('selected');

    // Perbarui jumlah terjawab
    document.getElementById('answeredCount').textContent = Object.keys(userAnswers).length;
}

// ================= KOREKSI & HITUNG NILAI AKHIR =================
function finishQuiz(isTimeout) {
    if (isSubmitted) return;

    // Konfirmasi jika masih ada soal kosong dan waktu belum habis
    const answeredTotal = Object.keys(userAnswers).length;
    if (!isTimeout && answeredTotal < questionsData.length) {
        const confirmSubmit = confirm(`Kamu baru menjawab ${answeredTotal} dari ${questionsData.length} soal. Yakin ingin menyelesaikan dan melihat nilai sekarang?`);
        if (!confirmSubmit) return;
    }

    isSubmitted = true;
    clearInterval(timerInterval);

    let correctCount = 0;

    questionsData.forEach((item, index) => {
        const chosen = userAnswers[index];
        const buttons = document.querySelectorAll(`#options-${index} .option-btn`);
        const feedbackBox = document.getElementById(`feedback-${index}`);

        // Kunci semua tombol & beri warna koreksi
        buttons.forEach(btn => {
            btn.disabled = true;
            btn.classList.remove('selected');
        });

        // Hijaukan kunci jawaban yang benar
        const correctBtn = document.getElementById(`opt-${index}-${item.answer}`);
        correctBtn.classList.add('correct');

        if (chosen === item.answer) {
            correctCount++;
            feedbackBox.className = 'feedback-box show correct';
            feedbackBox.innerHTML = `✅ <strong>Benar!</strong> Jawabanmu (${chosen}) tepat.`;
        } else if (chosen) {
            const wrongBtn = document.getElementById(`opt-${index}-${chosen}`);
            wrongBtn.classList.add('wrong');
            feedbackBox.className = 'feedback-box show wrong';
            feedbackBox.innerHTML = `❌ <strong>Salah.</strong> Kamu memilih <strong>${chosen}</strong>. Jawaban yang benar adalah <strong>${item.answer}. ${item.options[item.answer]}</strong>.`;
        } else {
            feedbackBox.className = 'feedback-box show wrong';
            feedbackBox.innerHTML = `⚠️ <strong>Tidak Dijawab.</strong> Jawaban yang benar adalah <strong>${item.answer}. ${item.options[item.answer]}</strong>.`;
        }
    });

    const wrongCount = questionsData.length - correctCount;
    const score = Math.round((correctCount / questionsData.length) * 100);
    const nameInput = document.getElementById('studentName').value.trim();

    document.getElementById('finalScore').textContent = score;
    document.getElementById('totalCorrect').textContent = correctCount;
    document.getElementById('totalWrong').textContent = wrongCount;
    document.getElementById('resultTitle').textContent = isTimeout
        ? "Waktu 60 Menit Habis! ⏰"
        : score >= 80 ? "Luar Biasa! 🎉" : score >= 60 ? "Bagus! Terus Berlatih 👍" : "Tetap Semangat Belajar! 💪";
    document.getElementById('resultSubtitle').textContent = nameInput
        ? `Hasil pengerjaan atas nama ${nameInput}`
        : "Berikut ringkasan hasil latihan soalmu:";

    document.getElementById('submitArea').style.display = 'none';
    document.getElementById('resultCard').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetQuiz() {
    isSubmitted = false;
    userAnswers = {};
    document.getElementById('answeredCount').textContent = '0';
    document.getElementById('resultCard').classList.remove('show');
    document.getElementById('submitArea').style.display = 'block';
    document.getElementById('timerPill').classList.remove('warning');

    renderQuestions();
    startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
