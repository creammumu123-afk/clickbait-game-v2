const allQuestions = [
    { text: "ด่วน!! นักเรียนคนนี้ทำสิ่งที่ไม่มีใครคาดคิด 😱", answer: true, explain: "ใช้คำจูงใจและปกปิดเนื้อหา เป็นลักษณะของ Clickbait" },
    { text: "กระทรวงสาธารณสุขแนะ 5 วิธีล้างมือให้สะอาด", answer: false, explain: "เป็นการให้ข้อมูลที่เป็นประโยชน์ ไม่มีการปิดบังเนื้อหา" },
    { text: "ช็อกทั้งวงการ! ดาราดังซุ่มแต่งงานเงียบ (อ่านต่อ...)", answer: true, explain: "ใช้คำกระตุ้นอารมณ์และให้กดอ่านต่อเพื่อดูความจริง" },
    { text: "พยากรณ์อากาศ: พรุ่งนี้จะมีฝนตกหนักในบางพื้นที่", answer: false, explain: "แจ้งข้อเท็จจริงเพื่อเตือนภัย ไม่ใช่การล่อให้คลิก" },
    { text: "คุณจะไม่เชื่อแน่! แค่กินสิ่งนี้พุงยุบทันทีใน 1 คืน", answer: true, explain: "อวดอ้างสรรพคุณเกินจริงเพื่อสร้างความสนใจ" },
    { text: "เปิดขั้นตอนการลงทะเบียนรับเงินคืนประกันไฟฟ้า", answer: false, explain: "บอกเนื้อหาชัดเจน ไม่ได้ล่อให้คลิกด้วยความสงสัย" },
    { text: "ชาวเน็ตแห่แชร์! วิธีรวยทางลัด ทำได้จริงไม่จกตา", answer: true, explain: "ใช้คำดึงดูดและอ้างกระแสสังคม เป็น Clickbait" },
    { text: "รวม 10 เมนูอาหารเช้าทำง่าย ประหยัดเวลา", answer: false, explain: "พาดหัวข่าวบอกสิ่งที่ผู้เล่นจะได้รับชัดเจน" },
    { text: "อวสานอาหารเย็น! เจอสิ่งนี้ในจานข้าว แทบอ้วก!!", answer: true, explain: "ใช้คำรุนแรงและปกปิดข้อมูลเพื่อล่อให้คลิก" },
    { text: "แบงก์ชาติเตือนภัย มิจฉาชีพส่ง SMS ปลอมระบาด", answer: false, explain: "ข้อมูลแจ้งเตือนภัยที่มีเนื้อหาชัดเจน" },
    { text: "อึ้ง! ท่านอนบอกนิสัย ใครนอนท่านี้เป็นคนเจ้าชู้", answer: true, explain: "พาดหัวให้สงสัยเกินจริงเพื่อล่อให้คลิก" },
    { text: "กรมอุตุนิยมวิทยาประกาศเตือนพายุฤดูร้อนฉบับที่ 1", answer: false, explain: "เป็นการแจ้งข่าวสารราชการที่เป็นข้อเท็จจริง" },
    { text: "คลิปหลุด! นาทีระทึก รถเก๋งเกือบตกเหวเพราะสิ่งนี้", answer: true, explain: "ใช้คำว่า 'เพราะสิ่งนี้' เพื่อปกปิดข้อมูลสำคัญให้คนคลิกดู" },
    { text: "วิธีสมัครใช้งานแอปพลิเคชันทางรัฐแบบละเอียด", answer: false, explain: "หัวข้อชัดเจนบอกเนื้อหาที่จะได้รับ" },
    { text: "เตือนภัย! อย่ากดลิงก์นี้เด็ดขาด ถ้าไม่อยากเงินหมดบัญชี", answer: true, explain: "ใช้ความกลัวและคำว่า 'เด็ดขาด' เพื่อกระตุ้นให้คลิกดู" },
    { text: "ขั้นตอนการทำพาสปอร์ตใหม่ที่สถานีกรุงเทพ อภิวัฒน์", answer: false, explain: "บอกข้อมูลการให้บริการที่เป็นประโยชน์ชัดเจน" },
    { text: "เผยความลับ! หน้าใสไร้สิวใน 3 วันด้วยของในครัว", answer: true, explain: "ใช้คำว่า 'เผยความลับ' และสรรพคุณเกินจริง" },
    { text: "ตารางเวลาเดินรถไฟฟ้า BTS และ MRT ทุกสาย", answer: false, explain: "ให้ข้อมูลที่เป็นข้อเท็จจริงและไม่มีส่วนปกปิด" },
    { text: "คนไทยไม่ทน! แห่คอมเมนต์ถล่มหลังเห็นภาพนี้", answer: true, explain: "ใช้กระแสอารมณ์และปกปิด 'ภาพนี้' เพื่อล่อให้คลิกดู" },
    { text: "กระทรวงมหาดไทยเปิดรับสมัครสอบราชการ 5,000 อัตรา", answer: false, explain: "พาดหัวข่าวบอกสาระสำคัญครบถ้วน" }
];

let gameQuestions = [];
let current = 0;
let score = 0;
let userAnswers = [];

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    if (type === 'correct') {
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);
    } else {
        osc.frequency.setValueAtTime(200, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
    }
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    osc.start(); osc.stop(audioCtx.currentTime + 0.2);
}

function createBgSymbols() {
    const bg = document.getElementById('bg-symbols');
    for (let i = 0; i < 15; i++) {
        const span = document.createElement('span');
        span.innerText = '?'; span.className = 'floating-q';
        span.style.left = Math.random() * 100 + 'vw';
        span.style.animationDuration = (Math.random() * 3 + 2) + 's';
        span.style.animationDelay = Math.random() * 5 + 's';
        bg.appendChild(span);
    }
}
createBgSymbols();

function shuffle(array) { return array.sort(() => Math.random() - 0.5); }

function startGame() {
    current = 0; score = 0; userAnswers = [];
    gameQuestions = shuffle([...allQuestions]).slice(0, 10); 
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    const q = gameQuestions[current];
    document.getElementById("current-idx").innerText = current + 1;
    document.getElementById("question-text").innerText = q.text;
    document.getElementById("choices-area").classList.remove("hidden");
    document.getElementById("feedback-area").classList.add("hidden");
    document.getElementById("progress-fill").style.width = ((current + 1) / 10) * 100 + "%";
}

function answer(choice) {
    const q = gameQuestions[current];
    const isCorrect = (choice === q.answer);
    document.getElementById("choices-area").classList.add("hidden");
    document.getElementById("feedback-area").classList.remove("hidden");
    userAnswers.push({ text: q.text, correct: isCorrect });
    if (isCorrect) {
        score++; playSound('correct');
        document.getElementById("status-pill").innerText = "✔ ถูกต้อง!";
        document.getElementById("status-pill").style.background = "#7dc97f";
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    } else {
        playSound('wrong');
        document.getElementById("status-pill").innerText = "❌ ผิดไปนิดนะ";
        document.getElementById("status-pill").style.background = "#f28d8d";
    }
    document.getElementById("explain-text").innerText = q.explain;
}

function nextQuestion() {
    current++;
    if (current < 10) showQuestion();
    else endGame();
}

function endGame() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("total-score").innerText = score;
    const rankName = document.getElementById("rank-name");
    if (score === 10) { rankName.innerText = "เซียนส่องคลิกเบต 🏆"; confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } }); }
    else if (score >= 7) rankName.innerText = "นักสืบสายตาเทพ 🕵️‍♂️";
    else if (score >= 4) rankName.innerText = "นักสืบฝึกหัด 🔍";
    else rankName.innerText = "มือใหม่หัดส่อง 🐣";
    renderSummary();
}

function renderSummary() {
    const summaryArea = document.getElementById("answer-summary");
    summaryArea.innerHTML = userAnswers.map((ans, i) => `
        <div class="summary-item">
            <span>${ans.correct ? '✅' : '❌'}</span>
            <div><strong>ข้อ ${i+1}:</strong> ${ans.text}</div>
        </div>
    `).join('');
}

function restartGame() { startGame(); }