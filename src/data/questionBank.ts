import type { PracticeQuestion, QuizQuestion } from '../types/mpi';

/**
 * 10 SOAL LATIHAN INTERAKTIF
 * Terdiri dari:
 * - Soal 1–4: Pilihan Ganda
 * - Soal 5–7: Isian Singkat (mendukung pecahan atau desimal)
 * - Soal 8–10: Pencocokan Sisi Interaktif (Drag-and-Drop / Tap-to-Match)
 */
export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'lat1',
    number: 1,
    objectiveId: 'tp1',
    type: 'mc',
    prompt:
      'Perhatikan segitiga siku-siku ABC (siku-siku di C) di samping. Jika sudut acuan θ berada di titik B, sisi manakah yang merupakan Sisi Depan?',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'B',
      thetaLabel: 'θ',
      sideABLabel: 'AB',
      sideBCLabel: 'BC',
      sideACLabel: 'AC',
      angleA: 35,
    },
    options: [
      { id: 'a', text: 'Sisi AB' },
      { id: 'b', text: 'Sisi BC' },
      { id: 'c', text: 'Sisi AC' },
      { id: 'd', text: 'Sisi AB dan BC' },
    ],
    correctOptionId: 'c',
    hint: 'Petunjuk: Sisi Depan adalah sisi yang letaknya tepat berseberangan (tidak menyentuh) titik sudut acuan B.',
    reinforcement:
      'Tepat sekali! Karena sudut θ berada di titik B, sisi yang menghadap langsung ke B adalah AC. Sementara BC mengapit sudut B (samping), dan AB adalah sisi miring.',
  },
  {
    id: 'lat2',
    number: 2,
    objectiveId: 'tp2',
    type: 'mc',
    prompt:
      'Suatu segitiga siku-siku memiliki panjang sisi depan = 8 cm, sisi samping = 15 cm, dan sisi miring = 17 cm terhadap sudut α. Nilai cos α adalah ...',
    options: [
      { id: 'a', text: '8/17', latex: '\\frac{8}{17}' },
      { id: 'b', text: '15/17', latex: '\\frac{15}{17}' },
      { id: 'c', text: '8/15', latex: '\\frac{8}{15}' },
      { id: 'd', text: '17/15', latex: '\\frac{17}{15}' },
    ],
    correctOptionId: 'b',
    hint: 'Petunjuk: Ingat jembatan keledai CosSaMi — Kosinus membandingkan Sisi Samping dengan Sisi Miring.',
    reinforcement:
      'Bagus! cos α = Samping / Miring = 15/17 (≈ 0,8824). Jangan tertukar dengan sin α (8/17) atau sec α (17/15).',
  },
  {
    id: 'lat3',
    number: 3,
    objectiveId: 'tp3',
    type: 'mc',
    prompt: 'Nilai eksak dari operasi sudut istimewa berikut adalah ...',
    formulaLatex: '\\sin 60^\\circ + \\cos 30^\\circ = \\dots',
    options: [
      { id: 'a', text: '1', latex: '1' },
      { id: 'b', text: '1/2 √2', latex: '\\frac{1}{2}\\sqrt{2}' },
      { id: 'c', text: '√3', latex: '\\sqrt{3}' },
      { id: 'd', text: '2√3', latex: '2\\sqrt{3}' },
    ],
    correctOptionId: 'c',
    hint: 'Petunjuk: Cek tabel sudut istimewa: nilai sin 60° sama dengan nilai cos 30°, yaitu ½√3. Jumlahkan ½√3 + ½√3.',
    reinforcement:
      'Benar! ½√3 + ½√3 = (½ + ½)√3 = 1√3 = √3 (≈ 1,7321).',
  },
  {
    id: 'lat4',
    number: 4,
    objectiveId: 'tp4',
    type: 'mc',
    prompt:
      'Sebuah ramp aksesibilitas di bengkel SMK memiliki tinggi ujung atas 0,6 meter dan membentuk sudut kemiringan 30° terhadap lantai datar. Berapa panjang lintasan miring ramp tersebut?',
    diagram: {
      vertexA: 'Pangkal (A)',
      vertexB: 'Ujung Atas (B)',
      vertexC: 'Bawah (C)',
      refAngleVertex: 'A',
      thetaLabel: '30°',
      sideABLabel: 'L = ?',
      sideBCLabel: '0,6 m',
      sideACLabel: 'datar',
      angleA: 30,
    },
    options: [
      { id: 'a', text: '0,3 meter' },
      { id: 'b', text: '1,2 meter' },
      { id: 'c', text: '0,6√3 meter' },
      { id: 'd', text: '1,8 meter' },
    ],
    correctOptionId: 'b',
    hint: 'Petunjuk: Tinggi 0,6 m adalah sisi depan sudut 30°, sedangkan panjang lintasan ramp (L) adalah sisi miring. Gunakan sin 30° = 0,6 / L.',
    reinforcement:
      'Mantap! Karena sin 30° = ½ = 0,6 / L, maka L = 0,6 × 2 = 1,2 meter.',
  },
  {
    id: 'lat5',
    number: 5,
    objectiveId: 'tp2',
    type: 'fill',
    prompt:
      'Segitiga siku-siku PQR siku-siku di Q memiliki panjang PQ = 6 cm, QR = 8 cm, dan sisi miring PR = 10 cm. Tentukan nilai sin R! (Tulis dalam bentuk pecahan seperti 3/5 atau desimal seperti 0,6)',
    diagram: {
      vertexA: 'R',
      vertexB: 'P',
      vertexC: 'Q',
      refAngleVertex: 'A',
      thetaLabel: 'R',
      sideABLabel: '10 cm',
      sideBCLabel: '6 cm',
      sideACLabel: '8 cm',
      angleA: 37,
    },
    placeholder: 'Contoh: 3/5 atau 0,6',
    acceptedNumericValue: 0.6,
    tolerance: 0.01,
    displayExactAnswer: '3/5 (atau 0,6)',
    hint: 'Petunjuk: Sudut acuan berada di titik R. Sisi di depan sudut R adalah PQ (6 cm), dan sisi miringnya adalah PR (10 cm). Hitung Depan / Miring!',
    reinforcement:
      'Hebat! sin R = PQ / PR = 6 / 10 = 3/5 = 0,6.',
  },
  {
    id: 'lat6',
    number: 6,
    objectiveId: 'tp2',
    type: 'fill',
    prompt:
      'Diketahui nilai cos α = 5/13 untuk suatu sudut lancip α. Tentukan nilai sec α! (Tulis pecahan seperti 13/5 atau desimal)',
    formulaLatex: '\\cos \\alpha = \\frac{5}{13} \\implies \\sec \\alpha = \\dots',
    placeholder: 'Contoh: 13/5 atau 2,6',
    acceptedNumericValue: 2.6,
    tolerance: 0.01,
    displayExactAnswer: '13/5 (atau 2,6)',
    hint: 'Petunjuk: Ingat hubungan kebalikan sec α = 1 / cos α. Balikkan pembilang dan penyebut dari 5/13!',
    reinforcement:
      'Benar sekali! Karena sec α adalah kebalikan dari cos α, maka sec α = 13/5 = 2,6.',
  },
  {
    id: 'lat7',
    number: 7,
    objectiveId: 'tp4',
    type: 'fill',
    prompt:
      'Sebuah panel surya selebar 2 meter dipasang miring dengan sudut 30° terhadap atap datar. Berapakah tinggi penyangga vertikal di ujung belakang panel tersebut (dalam meter)?',
    diagram: {
      vertexA: 'Depan Panel (A)',
      vertexB: 'Ujung Belakang (B)',
      vertexC: 'Atap (C)',
      refAngleVertex: 'A',
      thetaLabel: '30°',
      sideABLabel: '2 m',
      sideBCLabel: 't = ?',
      sideACLabel: 'atap',
      angleA: 30,
    },
    placeholder: 'Masukkan angka dalam meter',
    unitLabel: 'meter',
    acceptedNumericValue: 1,
    tolerance: 0.01,
    displayExactAnswer: '1 meter',
    hint: 'Petunjuk: Lebar panel (2 m) merupakan sisi miring dan penyangga vertikal (t) merupakan sisi depan sudut 30°. Ingat sin 30° = ½.',
    reinforcement:
      'Tepat! t = 2 × sin 30° = 2 × ½ = 1 meter.',
  },
  {
    id: 'lat8',
    number: 8,
    objectiveId: 'tp1',
    type: 'match',
    prompt:
      'Seret atau pilih peran setiap sisi pada segitiga ABC (siku-siku di C) jika sudut acuan θ berada di TITIK A.',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'A',
      thetaLabel: 'θ',
      sideABLabel: 'AB',
      sideBCLabel: 'BC',
      sideACLabel: 'AC',
      angleA: 38,
    },
    sides: [
      { id: 'BC', label: 'Sisi BC (vertikal)' },
      { id: 'AC', label: 'Sisi AC (mendatar)' },
      { id: 'AB', label: 'Sisi AB (diagonal)' },
    ],
    correctMapping: {
      BC: 'depan',
      AC: 'samping',
      AB: 'miring',
    },
    hint: 'Petunjuk: Sudut acuan di A. Sisi BC ada di seberang A, sisi AC menempel di A, dan AB selalu di hadapan sudut siku-siku C.',
    reinforcement:
      'Sempurna! Dari sudut A: BC adalah Sisi Depan, AC adalah Sisi Samping, dan AB adalah Sisi Miring.',
  },
  {
    id: 'lat9',
    number: 9,
    objectiveId: 'tp1',
    type: 'match',
    prompt:
      'Sekarang sudut acuan θ dipindahkan ke TITIK B pada segitiga yang sama (siku-siku di C). Cocokkan kembali peran setiap sisi!',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'B',
      thetaLabel: 'θ',
      sideABLabel: 'AB',
      sideBCLabel: 'BC',
      sideACLabel: 'AC',
      angleA: 38,
    },
    sides: [
      { id: 'AC', label: 'Sisi AC (mendatar)' },
      { id: 'BC', label: 'Sisi BC (vertikal)' },
      { id: 'AB', label: 'Sisi AB (diagonal)' },
    ],
    correctMapping: {
      AC: 'depan',
      BC: 'samping',
      AB: 'miring',
    },
    hint: 'Petunjuk: Saat sudut acuan pindah ke B, sisi depan dan samping ikut bertukar! Yang menghadap B sekarang adalah AC.',
    reinforcement:
      'Luar biasa! Kamu sudah paham bahwa Sisi Depan dan Sisi Samping selalu bergantung pada posisi sudut acuan, sedangkan Sisi Miring tetap AB.',
  },
  {
    id: 'lat10',
    number: 10,
    objectiveId: 'tp1',
    type: 'match',
    prompt:
      'Perhatikan segitiga siku-siku PQR dengan siku-siku di Q. Jika sudut acuan θ berada di titik P, cocokkan peran sisi QR, PQ, dan PR!',
    diagram: {
      vertexA: 'P',
      vertexB: 'R',
      vertexC: 'Q',
      refAngleVertex: 'A',
      thetaLabel: 'θ',
      sideABLabel: 'PR',
      sideBCLabel: 'QR',
      sideACLabel: 'PQ',
      angleA: 42,
    },
    sides: [
      { id: 'QR', label: 'Sisi QR' },
      { id: 'PQ', label: 'Sisi PQ' },
      { id: 'PR', label: 'Sisi PR' },
    ],
    correctMapping: {
      QR: 'depan',
      PQ: 'samping',
      PR: 'miring',
    },
    hint: 'Petunjuk: Siku-siku di Q, artinya sisi di depan Q yaitu PR adalah sisi miring. Dari titik P, sisi di seberangnya adalah QR.',
    reinforcement:
      'Benar semua! PR di depan siku-siku Q adalah Miring, QR di depan sudut P adalah Depan, dan PQ yang mengapit P adalah Samping.',
  },
];

/**
 * BANK SOAL KUIS EVALUASI (22 Soal Terverifikasi)
 * Setiap sesi kuis mengambil 10 soal acak dari bank ini.
 * KKTP = 75.
 */
export const QUIZ_BANK: QuizQuestion[] = [
  // === TP 1: Identifikasi Sisi (5 soal) ===
  {
    id: 'q1',
    objectiveId: 'tp1',
    subtopicLabel: 'Identifikasi Sisi Segitiga Siku-Siku',
    remedialSection: 'materi',
    prompt:
      'Pada segitiga siku-siku KLM dengan siku-siku di L, sisi manakah yang merupakan sisi miring (hipotenusa)?',
    options: [
      { id: 'a', text: 'Sisi KL' },
      { id: 'b', text: 'Sisi LM' },
      { id: 'c', text: 'Sisi KM' },
      { id: 'd', text: 'Bergantung pada sudut lancipnya' },
    ],
    correctOptionId: 'c',
    explanation:
      'Sisi miring (hipotenusa) selalu terletak di hadapan sudut siku-siku (∠L = 90°), yaitu sisi KM.',
  },
  {
    id: 'q2',
    objectiveId: 'tp1',
    subtopicLabel: 'Identifikasi Sisi Segitiga Siku-Siku',
    remedialSection: 'materi',
    prompt:
      'Segitiga siku-siku ABC siku-siku di C. Jika sudut acuan berada di titik A, pasangan sisi depan dan sisi samping berturut-turut adalah ...',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'A',
      thetaLabel: 'θ',
      sideABLabel: 'AB',
      sideBCLabel: 'BC',
      sideACLabel: 'AC',
      angleA: 35,
    },
    options: [
      { id: 'a', text: 'BC dan AC' },
      { id: 'b', text: 'AC dan BC' },
      { id: 'c', text: 'AB dan AC' },
      { id: 'd', text: 'BC dan AB' },
    ],
    correctOptionId: 'a',
    explanation:
      'Dari sudut A, sisi di hadapannya adalah BC (depan) dan sisi yang mengapit A bersama sisi miring AB adalah AC (samping).',
  },
  {
    id: 'q3',
    objectiveId: 'tp1',
    subtopicLabel: 'Identifikasi Sisi Segitiga Siku-Siku',
    remedialSection: 'materi',
    prompt:
      'Apa yang terjadi pada sisi depan dan sisi samping ketika sudut acuan dipindahkan dari sudut lancip A ke sudut lancip B dalam satu segitiga siku-siku yang sama?',
    options: [
      { id: 'a', text: 'Sisi miring ikut bertukar menjadi sisi depan' },
      { id: 'b', text: 'Sisi depan dan sisi samping saling bertukar peran, sedangkan sisi miring tetap' },
      { id: 'c', text: 'Semua sisi tetap memiliki nama peran yang sama' },
      { id: 'd', text: 'Panjang sisi segitiga berubah menjadi dua kali lipat' },
    ],
    correctOptionId: 'b',
    explanation:
      'Memindahkan sudut acuan dari A ke B menukar peran sisi depan dan sisi samping, sementara sisi miring tetap berada di depan sudut 90°.',
  },
  {
    id: 'q4',
    objectiveId: 'tp1',
    subtopicLabel: 'Identifikasi Sisi Segitiga Siku-Siku',
    remedialSection: 'materi',
    prompt:
      'Diketahui segitiga PQR siku-siku di P. Jika kita meninjau sudut lancip R, maka sisi PQ berfungsi sebagai ...',
    options: [
      { id: 'a', text: 'Sisi miring' },
      { id: 'b', text: 'Sisi samping' },
      { id: 'c', text: 'Sisi depan' },
      { id: 'd', text: 'Garis tinggi' },
    ],
    correctOptionId: 'c',
    explanation:
      'Siku-siku di P membuat QR menjadi sisi miring. Untuk sudut R, sisi yang berhadapan langsung dengannya adalah PQ (sisi depan).',
  },
  {
    id: 'q5',
    objectiveId: 'tp1',
    subtopicLabel: 'Identifikasi Sisi Segitiga Siku-Siku',
    remedialSection: 'materi',
    prompt:
      'Pernyataan manakah yang SELALU BENAR mengenai panjang sisi miring pada setiap segitiga siku-siku?',
    options: [
      { id: 'a', text: 'Selalu lebih pendek dari sisi depan' },
      { id: 'b', text: 'Selalu sama panjang dengan sisi samping' },
      { id: 'c', text: 'Selalu merupakan sisi terpanjang dibandingkan kedua sisi lainnya' },
      { id: 'd', text: 'Selalu bernilai bilangan bulat' },
    ],
    correctOptionId: 'c',
    explanation:
      'Menurut Teorema Pythagoras c² = a² + b², nilai c (sisi miring) selalu lebih besar dari masing-masing a dan b.',
  },

  // === TP 2: Enam Perbandingan Trigonometri (6 soal) ===
  {
    id: 'q6',
    objectiveId: 'tp2',
    subtopicLabel: 'Definisi sin, cos, tan & Kebalikannya',
    remedialSection: 'materi',
    prompt:
      'Pada segitiga siku-siku dengan panjang sisi depan = 5 cm, sisi samping = 12 cm, dan sisi miring = 13 cm, berapakah nilai sin θ?',
    options: [
      { id: 'a', text: '5/12', latex: '\\frac{5}{12}' },
      { id: 'b', text: '12/13', latex: '\\frac{12}{13}' },
      { id: 'c', text: '5/13', latex: '\\frac{5}{13}' },
      { id: 'd', text: '13/5', latex: '\\frac{13}{5}' },
    ],
    correctOptionId: 'c',
    explanation:
      'SinDeMi: sin θ = Depan / Miring = 5 / 13 (≈ 0,3846).',
  },
  {
    id: 'q7',
    objectiveId: 'tp2',
    subtopicLabel: 'Definisi sin, cos, tan & Kebalikannya',
    remedialSection: 'materi',
    prompt:
      'Diketahui segitiga siku-siku ABC (siku-siku di C) dengan panjang BC = 9 cm dan AB = 15 cm. Jika α adalah sudut di A, maka nilai tan α adalah ...',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'A',
      thetaLabel: 'α',
      sideABLabel: '15 cm',
      sideBCLabel: '9 cm',
      sideACLabel: '?',
      angleA: 37,
    },
    options: [
      { id: 'a', text: '3/4', latex: '\\frac{3}{4}' },
      { id: 'b', text: '4/3', latex: '\\frac{4}{3}' },
      { id: 'c', text: '3/5', latex: '\\frac{3}{5}' },
      { id: 'd', text: '4/5', latex: '\\frac{4}{5}' },
    ],
    correctOptionId: 'a',
    explanation:
      'Cari AC dengan Pythagoras: AC = √(15² - 9²) = √(225 - 81) = √144 = 12 cm. Dari sudut A: Depan = BC = 9 cm, Samping = AC = 12 cm. Jadi tan α = 9/12 = 3/4 (0,75).',
  },
  {
    id: 'q8',
    objectiveId: 'tp2',
    subtopicLabel: 'Definisi sin, cos, tan & Kebalikannya',
    remedialSection: 'materi',
    prompt: 'Jika nilai sin θ = 4/5 untuk sudut lancip θ, maka nilai csc θ adalah ...',
    options: [
      { id: 'a', text: '3/5', latex: '\\frac{3}{5}' },
      { id: 'b', text: '5/4', latex: '\\frac{5}{4}' },
      { id: 'c', text: '5/3', latex: '\\frac{5}{3}' },
      { id: 'd', text: '4/3', latex: '\\frac{4}{3}' },
    ],
    correctOptionId: 'b',
    explanation:
      'Hubungan kebalikan menyatakan csc θ = 1 / sin θ = 1 / (4/5) = 5/4 (1,25).',
  },
  {
    id: 'q9',
    objectiveId: 'tp2',
    subtopicLabel: 'Definisi sin, cos, tan & Kebalikannya',
    remedialSection: 'materi',
    prompt: 'Diketahui sudut lancip β memenuhi tan β = 7/24. Berapakah nilai cos β?',
    options: [
      { id: 'a', text: '7/25', latex: '\\frac{7}{25}' },
      { id: 'b', text: '24/25', latex: '\\frac{24}{25}' },
      { id: 'c', text: '25/24', latex: '\\frac{25}{24}' },
      { id: 'd', text: '24/7', latex: '\\frac{24}{7}' },
    ],
    correctOptionId: 'b',
    explanation:
      'Dari tan β = Depan/Samping = 7/24, sisi miring = √(7² + 24²) = √(49 + 576) = √625 = 25. Maka cos β = Samping/Miring = 24/25 (0,96).',
  },
  {
    id: 'q10',
    objectiveId: 'tp2',
    subtopicLabel: 'Definisi sin, cos, tan & Kebalikannya',
    remedialSection: 'materi',
    prompt: 'Nilai cot θ merupakan kebalikan dari tan θ. Rumus perbandingan sisinya adalah ...',
    options: [
      { id: 'a', text: 'Miring / Depan' },
      { id: 'b', text: 'Miring / Samping' },
      { id: 'c', text: 'Samping / Depan' },
      { id: 'd', text: 'Depan / Samping' },
    ],
    correctOptionId: 'c',
    explanation:
      'Karena tan θ = Depan / Samping, kebalikannya yaitu cot θ = Samping / Depan.',
  },
  {
    id: 'q11',
    objectiveId: 'tp2',
    subtopicLabel: 'Definisi sin, cos, tan & Kebalikannya',
    remedialSection: 'materi',
    prompt:
      'Segitiga siku-siku XYZ siku-siku di Y memiliki XY = 6 cm dan YZ = 8 cm. Nilai sec X adalah ...',
    options: [
      { id: 'a', text: '5/3', latex: '\\frac{5}{3}' },
      { id: 'b', text: '5/4', latex: '\\frac{5}{4}' },
      { id: 'c', text: '3/5', latex: '\\frac{3}{5}' },
      { id: 'd', text: '4/3', latex: '\\frac{4}{3}' },
    ],
    correctOptionId: 'a',
    explanation:
      'Sisi miring XZ = √(6² + 8²) = 10 cm. Dari sudut X: Samping = XY = 6 cm dan Miring = XZ = 10 cm. Jadi sec X = Miring/Samping = 10/6 = 5/3 (≈ 1,6667).',
  },

  // === TP 3: Sudut Istimewa (5 soal) ===
  {
    id: 'q12',
    objectiveId: 'tp3',
    subtopicLabel: 'Sudut Istimewa (0°–90°)',
    remedialSection: 'materi',
    prompt: 'Nilai eksak dari sin 45° · cos 45° adalah ...',
    formulaLatex: '\\sin 45^\\circ \\times \\cos 45^\\circ = \\dots',
    options: [
      { id: 'a', text: '1', latex: '1' },
      { id: 'b', text: '1/2', latex: '\\frac{1}{2}' },
      { id: 'c', text: '1/2 √2', latex: '\\frac{1}{2}\\sqrt{2}' },
      { id: 'd', text: '1/4', latex: '\\frac{1}{4}' },
    ],
    correctOptionId: 'b',
    explanation:
      'sin 45° = ½√2 dan cos 45° = ½√2. Hasil kalinya: (½√2)(½√2) = ¼ × 2 = ½ (0,5).',
  },
  {
    id: 'q13',
    objectiveId: 'tp3',
    subtopicLabel: 'Sudut Istimewa (0°–90°)',
    remedialSection: 'materi',
    prompt: 'Mengapa nilai tan 90° dinyatakan "tidak terdefinisi"?',
    options: [
      { id: 'a', text: 'Karena sin 90° bernilai 0' },
      { id: 'b', text: 'Karena cos 90° bernilai 0 sehingga terjadi pembagian 1 / 0' },
      { id: 'c', text: 'Karena sudut 90° lebih besar dari 45°' },
      { id: 'd', text: 'Karena sisi miring menjadi nol' },
    ],
    correctOptionId: 'b',
    explanation:
      'tan θ = sin θ / cos θ. Pada θ = 90°, sin 90° = 1 dan cos 90° = 0. Pembagian dengan 0 (1/0) tidak terdefinisi dalam matematika.',
  },
  {
    id: 'q14',
    objectiveId: 'tp3',
    subtopicLabel: 'Sudut Istimewa (0°–90°)',
    remedialSection: 'materi',
    prompt: 'Berapakah nilai eksak dari cos 60° + sin 30° − tan 45°?',
    formulaLatex: '\\cos 60^\\circ + \\sin 30^\\circ - \\tan 45^\\circ = \\dots',
    options: [
      { id: 'a', text: '0', latex: '0' },
      { id: 'b', text: '1', latex: '1' },
      { id: 'c', text: '1/2', latex: '\\frac{1}{2}' },
      { id: 'd', text: '-1/2', latex: '-\\frac{1}{2}' },
    ],
    correctOptionId: 'a',
    explanation:
      'cos 60° = ½, sin 30° = ½, dan tan 45° = 1. Sehingga ½ + ½ − 1 = 1 − 1 = 0.',
  },
  {
    id: 'q15',
    objectiveId: 'tp3',
    subtopicLabel: 'Sudut Istimewa (0°–90°)',
    remedialSection: 'materi',
    prompt:
      'Dari penurunan segitiga sama sisi bersisi 2 satuan yang dibelah dua sama besar, diperoleh segitiga 30°-60°-90°. Panjang sisi yang berada di depan sudut 60° adalah ...',
    options: [
      { id: 'a', text: '1 satuan', latex: '1' },
      { id: 'b', text: '√2 satuan', latex: '\\sqrt{2}' },
      { id: 'c', text: '√3 satuan', latex: '\\sqrt{3}' },
      { id: 'd', text: '2 satuan', latex: '2' },
    ],
    correctOptionId: 'c',
    explanation:
      'Segitiga sama sisi bersisi 2 dibelah dua menghasilkan alas = 1 (di depan 30°) dan miring = 2. Tinggi di depan 60° adalah √(2² − 1²) = √3 satuan.',
  },
  {
    id: 'q16',
    objectiveId: 'tp3',
    subtopicLabel: 'Sudut Istimewa (0°–90°)',
    remedialSection: 'materi',
    prompt: 'Pasangan nilai eksak yang BENAR untuk sudut 30° dan 60° adalah ...',
    options: [
      { id: 'a', text: 'tan 30° = √3 dan sec 60° = 2' },
      { id: 'b', text: 'tan 30° = ⅓√3 dan sec 60° = 2' },
      { id: 'c', text: 'sin 30° = ½√3 dan cos 60° = ½' },
      { id: 'd', text: 'cot 30° = ⅓√3 dan csc 30° = 2' },
    ],
    correctOptionId: 'b',
    explanation:
      'tan 30° = 1/√3 = ⅓√3 (≈ 0,5774), sedangkan cos 60° = ½ sehingga sec 60° = 1/(½) = 2.',
  },

  // === TP 4: Masalah Kontekstual Vokasi SMK (6 soal) ===
  {
    id: 'q17',
    objectiveId: 'tp4',
    subtopicLabel: 'Aplikasi Kontekstual Vokasi SMK',
    remedialSection: 'contoh',
    prompt:
      'Seorang siswa Teknik Pengelasan membuat penyangga miring dari besi siku sepanjang 4 meter yang membentuk sudut 30° dengan lantai datar. Berapa tinggi ujung atas besi siku dari lantai?',
    options: [
      { id: 'a', text: '2 meter' },
      { id: 'b', text: '2√2 meter' },
      { id: 'c', text: '2√3 meter' },
      { id: 'd', text: '4√3 meter' },
    ],
    correctOptionId: 'a',
    explanation:
      'Tinggi adalah sisi depan sudut 30° dan besi 4 m adalah sisi miring. h = 4 × sin 30° = 4 × ½ = 2 meter.',
  },
  {
    id: 'q18',
    objectiveId: 'tp4',
    subtopicLabel: 'Aplikasi Kontekstual Vokasi SMK',
    remedialSection: 'contoh',
    prompt:
      'Seorang teknisi jaringan berdiri 15 meter dari kaki menara pemancar. Dari tinggi mata 1,5 m, ia mengukur sudut elevasi puncak menara sebesar 45°. Berapa tinggi total menara tersebut?',
    options: [
      { id: 'a', text: '15,0 meter' },
      { id: 'b', text: '16,5 meter' },
      { id: 'c', text: '18,5 meter' },
      { id: 'd', text: '30,0 meter' },
    ],
    correctOptionId: 'b',
    explanation:
      'Tinggi bagian atas menara = 15 × tan 45° = 15 × 1 = 15 m. Ditambah tinggi mata pengamat 1,5 m, maka tinggi total menara = 16,5 meter.',
  },
  {
    id: 'q19',
    objectiveId: 'tp4',
    subtopicLabel: 'Aplikasi Kontekstual Vokasi SMK',
    remedialSection: 'contoh',
    prompt:
      'Sebuah tangga listrik sepanjang 5 meter disandarkan ke dinding bengkel sehingga jarak kaki tangga ke dinding adalah 3 meter. Berapakah tinggi dinding yang dicapai ujung atas tangga dan nilai cosinus sudut antara tangga dengan lantai?',
    options: [
      { id: 'a', text: 'Tinggi 4 m dan cos θ = 3/5' },
      { id: 'b', text: 'Tinggi 4 m dan cos θ = 4/5' },
      { id: 'c', text: 'Tinggi 3,5 m dan cos θ = 3/5' },
      { id: 'd', text: 'Tinggi 4 m dan cos θ = 3/4' },
    ],
    correctOptionId: 'a',
    explanation:
      'Tinggi dinding = √(5² − 3²) = √(25 − 9) = 4 m. Sisi samping sudut terhadap lantai = 3 m dan miring = 5 m, sehingga cos θ = 3/5 (0,6).',
  },
  {
    id: 'q20',
    objectiveId: 'tp4',
    subtopicLabel: 'Aplikasi Kontekstual Vokasi SMK',
    remedialSection: 'contoh',
    prompt:
      'Sebuah rangka atap memiliki tinggi puncak 3 meter di tengah bentang. Jika kemiringan atap dibuat membentuk sudut 30° terhadap balok datar, berapa panjang batang kaso miring dari tepi ke puncak?',
    options: [
      { id: 'a', text: '1,5 meter' },
      { id: 'b', text: '3√3 meter' },
      { id: 'c', text: '6 meter' },
      { id: 'd', text: '3√2 meter' },
    ],
    correctOptionId: 'c',
    explanation:
      'Tinggi 3 m adalah sisi depan sudut 30° dan kaso miring (L) adalah sisi miring. sin 30° = 3 / L → ½ = 3 / L → L = 6 meter.',
  },
  {
    id: 'q21',
    objectiveId: 'tp4',
    subtopicLabel: 'Aplikasi Kontekstual Vokasi SMK',
    remedialSection: 'contoh',
    prompt:
      'Dalam pemasangan panel surya, tinggi penyangga belakang adalah 1,2 meter dan jarak mendatarnya √3 × 1,2 meter (≈ 2,0785 m). Berapa sudut kemiringan panel surya tersebut?',
    options: [
      { id: 'a', text: '30°' },
      { id: 'b', text: '45°' },
      { id: 'c', text: '60°' },
      { id: 'd', text: '90°' },
    ],
    correctOptionId: 'a',
    explanation:
      'tan θ = Depan / Samping = 1,2 / (1,2√3) = 1/√3 = ⅓√3. Sudut istimewa yang memiliki nilai tangen ⅓√3 adalah 30°.',
  },
  {
    id: 'q22',
    objectiveId: 'tp4',
    subtopicLabel: 'Aplikasi Kontekstual Vokasi SMK',
    remedialSection: 'contoh',
    prompt:
      'Sebuah truk pengangkut alat berat menaiki jalan tanjakan lurus sepanjang 100 meter dengan sudut tanjakan 30° terhadap bidang datar. Berapa kenaikan ketinggian vertikal yang dicapai truk?',
    options: [
      { id: 'a', text: '25 meter' },
      { id: 'b', text: '50 meter' },
      { id: 'c', text: '50√2 meter' },
      { id: 'd', text: '50√3 meter' },
    ],
    correctOptionId: 'b',
    explanation:
      'Jalan tanjakan 100 m adalah sisi miring. Kenaikan vertikal = 100 × sin 30° = 100 × ½ = 50 meter.',
  },
];
