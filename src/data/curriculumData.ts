import type {
  ApersepsiCase,
  LearningObjectiveId,
  SectionId,
  WorkedExample,
} from '../types/mpi';

/**
 * KONFIGURASI MUDAH DIEDIT:
 * Ubah data profil pengembang, daftar pustaka, dan identitas sekolah di bawah ini.
 */
export const DEVELOPER_PROFILE = {
  appTitle: 'Perbandingan Trigonometri pada Segitiga Siku-Siku',
  subject: 'Matematika SMK — Kelas X (Fase E / Kurikulum Merdeka)',
  duration: '±2 × 45 Menit (1 Pertemuan)',
  developerName: 'Tim Pengembang MPI Matematika SMK (Edit Nama Anda)',
  developerRole: 'Guru Matematika / Pengembang Media Pembelajaran',
  schoolName: 'SMK Negeri 1 Nusantara (Edit Nama Sekolah)',
  email: 'guru.matematika@smknusantara.sch.id',
  year: '2026',
  references: [
    'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2021). Matematika untuk SMA/SMK Kelas X (Buku Siswa & Buku Panduan Guru). Jakarta: Pusat Kurikulum dan Perbukuan.',
    'Keputusan Kepala BSKAP Kemendikbudristek tentang Capaian Pembelajaran Fase E Kurikulum Merdeka.',
    'Sullivan, M. (2020). Algebra & Trigonometry (11th ed.). Pearson Education.',
    'Standar Keselamatan Kerja Tangga Portabel (OSHA 1926.1053 / Rasio 4:1 ≈ 75°).',
  ],
};

export interface NavSectionMeta {
  id: SectionId;
  order: number;
  shortLabel: string;
  title: string;
  estimatedMinutes: string;
}

export const MPI_SECTIONS: NavSectionMeta[] = [
  { id: 'beranda', order: 1, shortLabel: 'Beranda', title: 'Beranda', estimatedMinutes: '3 mnt' },
  { id: 'tujuan', order: 2, shortLabel: 'Tujuan', title: 'Tujuan Pembelajaran', estimatedMinutes: '4 mnt' },
  { id: 'apersepsi', order: 3, shortLabel: 'Apersepsi', title: 'Apersepsi Kontekstual', estimatedMinutes: '8 mnt' },
  { id: 'materi', order: 4, shortLabel: 'Materi', title: 'Materi Interaktif', estimatedMinutes: '25 mnt' },
  { id: 'contoh', order: 5, shortLabel: 'Contoh Soal', title: 'Contoh Soal Bertahap', estimatedMinutes: '12 mnt' },
  { id: 'latihan', order: 6, shortLabel: 'Latihan', title: 'Latihan Interaktif', estimatedMinutes: '15 mnt' },
  { id: 'kuis', order: 7, shortLabel: 'Kuis', title: 'Kuis Evaluasi (KKTP 75)', estimatedMinutes: '15 mnt' },
  { id: 'refleksi', order: 8, shortLabel: 'Refleksi', title: 'Refleksi Diri', estimatedMinutes: '5 mnt' },
  { id: 'glosarium', order: 9, shortLabel: 'Glosarium', title: 'Glosarium & Rangkuman', estimatedMinutes: '3 mnt' },
  { id: 'profil', order: 10, shortLabel: 'Profil', title: 'Profil Pengembang', estimatedMinutes: '—' },
];

export const CAPAIAN_PEMBELAJARAN =
  'Pada akhir Fase E, peserta didik dapat menyatakan perbandingan trigonometri pada segitiga siku-siku dan menggunakannya untuk menyelesaikan masalah kontekstual dalam kehidupan sehari-hari maupun bidang kejuruan.';

export interface LearningObjectiveItem {
  id: LearningObjectiveId;
  code: string;
  title: string;
  description: string;
  targetStatement: string;
}

export const LEARNING_OBJECTIVES: LearningObjectiveItem[] = [
  {
    id: 'tp1',
    code: 'TP 1',
    title: 'Identifikasi Sisi Segitiga Siku-Siku',
    description:
      'Mengidentifikasi sisi depan, sisi samping, dan sisi miring terhadap suatu sudut lancip acuan (θ) pada segitiga siku-siku.',
    targetStatement: 'Saya mampu membedakan sisi depan, samping, dan miring saat sudut acuan berpindah.',
  },
  {
    id: 'tp2',
    code: 'TP 2',
    title: 'Enam Perbandingan Trigonometri',
    description:
      'Menentukan nilai sin, cos, tan, serta kebalikannya (csc, sec, cot) dari ukuran sisi-sisi segitiga siku-siku.',
    targetStatement: 'Saya ingin menguasai rumus SinDeMi, CosSaMi, TanDeSa dan kebalikannya.',
  },
  {
    id: 'tp3',
    code: 'TP 3',
    title: 'Sudut Istimewa (0°–90°)',
    description:
      'Menentukan nilai perbandingan trigonometri sudut istimewa (0°, 30°, 45°, 60°, 90°) dalam bentuk eksak serta memahami penurunannya.',
    targetStatement: 'Saya ingin menguasai nilai eksak sudut istimewa (0°, 30°, 45°, 60°, 90°).',
  },
  {
    id: 'tp4',
    code: 'TP 4',
    title: 'Pemecahan Masalah Vokasi SMK',
    description:
      'Menyelesaikan masalah kontekstual dunia kerja/vokasi SMK (kelistrikan, konstruksi, survei, energi terbarukan) menggunakan perbandingan trigonometri.',
    targetStatement: 'Saya ingin mahir menghitung masalah nyata di bengkel/lapangan kerja SMK.',
  },
];

export const APERSEPSI_CASES: ApersepsiCase[] = [
  {
    id: 'tangga',
    title: 'Kemiringan Tangga Teknisi Listrik',
    field: 'Teknik Ketenagalistrikan',
    summary:
      'Agar tidak tergelincir saat memperbaiki panel instalasi di ketinggian, standar K3 menyarankan kemiringan tangga sekitar 75° terhadap lantai (rasio jarak kaki ke dinding berbanding tinggi dinding 1 : 4).',
    question:
      'Jika panjang tangga teknisi adalah 4 meter dan dipasang pada sudut 75° terhadap lantai, bagaimana cara mengetahui jarak kaki tangga dari dinding tanpa harus mengukur langsung?',
    imagePath: '/src/assets/images/apersepsi_electrician_ladder_1796131387305.jpg',
    imageAlt: 'Ilustrasi teknisi listrik SMK memeriksa sudut kemiringan tangga 75 derajat terhadap lantai workshop.',
    highlightAngle: 'Sudut tangga ≈ 75°',
  },
  {
    id: 'panel-surya',
    title: 'Sudut Pemasangan Panel Surya',
    field: 'Teknik Energi Terbarukan',
    summary:
      'Teknisi pembangkit listrik tenaga surya memasang penyangga panel miring pada sudut 30° agar penyerapan sinar matahari optimal sepanjang hari.',
    question:
      'Jika lebar panel surya 2 meter membentuk sisi miring, berapa tinggi tiang penyangga vertikal di ujung belakang agar sudut kemiringannya tepat 30°?',
    imagePath: '/src/assets/images/apersepsi_solar_roof_1796131387817.jpg',
    imageAlt: 'Ilustrasi pemasangan panel surya miring pada rangka atap baja ringan dengan sudut elevasi.',
    highlightAngle: 'Sudut panel = 30°',
  },
  {
    id: 'ramp',
    title: 'Kemiringan Ramp Aksesibilitas',
    field: 'Teknik Konstruksi & Sipil',
    summary:
      'Untuk akses kursi roda yang aman di gedung bengkel baru, sudut kemiringan bidang miring (ramp) tidak boleh terlalu curam (umumnya ≤ 5°–7° atau perbandingan tinggi : datar tertentu).',
    question:
      'Bila perbedaan tinggi lantai adalah 0,6 meter dan sudut kemiringan yang diizinkan 6°, berapa panjang bidang miring minimal yang harus dicor?',
    imagePath: '/src/assets/images/apersepsi_wheelchair_ramp_1796131388069.jpg',
    imageAlt: 'Ilustrasi ramp beton aksesibilitas kursi roda di depan gedung sekolah kejuruan.',
    highlightAngle: 'Kemiringan ≤ 6°',
  },
  {
    id: 'atap',
    title: 'Sudut Kemiringan Kuda-Kuda Atap',
    field: 'Desain Pemodelan & Bangunan',
    summary:
      'Dalam menggambar rangka atap baja ringan (kuda-kuda), tukang dan drafter harus menentukan panjang kaso miring dari lebar bentang bangunan dan sudut kemiringan atap (misalnya 30° atau 45°).',
    question:
      'Jika setengah bentang bangunan 6 meter dan sudut atap 30°, mengapa kita cukup mengetahui sudut dan satu panjang sisi saja untuk menghitung panjang seluruh batang rangka?',
    svgType: 'atap',
    highlightAngle: 'Sudut kuda-kuda = 30°',
  },
];

export const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'ex1',
    number: 1,
    category: 'Dasar — Rasio Segitiga Siku-Siku',
    title: 'Menentukan sin, cos, dan tan dari Segitiga 3-4-5',
    problem:
      'Diketahui segitiga siku-siku ABC dengan siku-siku di C. Panjang sisi BC = 3 cm, AC = 4 cm, dan sisi miring AB = 5 cm. Tentukan nilai sin α, cos α, dan tan α jika sudut α berada di titik A.',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'A',
      thetaLabel: 'α',
      sideABLabel: '5 cm',
      sideBCLabel: '3 cm',
      sideACLabel: '4 cm',
      angleA: 37,
    },
    steps: [
      {
        title: 'Langkah 1: Identifikasi sisi terhadap sudut acuan α di titik A',
        description:
          'Sudut α berada di titik A. Sisi di hadapan sudut A adalah BC = 3 cm (Sisi Depan). Sisi yang menempel pada sudut A dan bukan sisi miring adalah AC = 4 cm (Sisi Samping). Sisi terpanjang di depan siku-siku C adalah AB = 5 cm (Sisi Miring).',
      },
      {
        title: 'Langkah 2: Hitung nilai sin α (SinDeMi = Depan / Miring)',
        description: 'Substitusikan panjang sisi depan (3 cm) dan sisi miring (5 cm).',
        latex: '\\sin \\alpha = \\frac{\\text{Depan}}{\\text{Miring}} = \\frac{BC}{AB} = \\frac{3}{5} = 0{,}6',
      },
      {
        title: 'Langkah 3: Hitung nilai cos α (CosSaMi = Samping / Miring)',
        description: 'Substitusikan panjang sisi samping (4 cm) dan sisi miring (5 cm).',
        latex: '\\cos \\alpha = \\frac{\\text{Samping}}{\\text{Miring}} = \\frac{AC}{AB} = \\frac{4}{5} = 0{,}8',
      },
      {
        title: 'Langkah 4: Hitung nilai tan α (TanDeSa = Depan / Samping)',
        description: 'Substitusikan panjang sisi depan (3 cm) dan sisi samping (4 cm).',
        latex: '\\tan \\alpha = \\frac{\\text{Depan}}{\\text{Samping}} = \\frac{BC}{AC} = \\frac{3}{4} = 0{,}75',
      },
    ],
    finalAnswer: 'sin α = 3/5 (0,6), cos α = 4/5 (0,8), dan tan α = 3/4 (0,75).',
  },
  {
    id: 'ex2',
    number: 2,
    category: 'Dasar — Perbandingan Kebalikan',
    title: 'Menentukan csc, sec, dan cot dengan Teorema Pythagoras',
    problem:
      'Sebuah pelat siku baja berbentuk segitiga siku-siku ABC (siku-siku di C) memiliki panjang AC = 5 cm dan AB = 13 cm. Jika sudut acuan β berada di titik B, tentukan nilai csc β, sec β, dan cot β.',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'B',
      thetaLabel: 'β',
      sideABLabel: '13 cm',
      sideBCLabel: '?',
      sideACLabel: '5 cm',
      angleA: 67,
    },
    steps: [
      {
        title: 'Langkah 1: Cari panjang sisi BC menggunakan Teorema Pythagoras',
        description: 'AB adalah sisi miring (13 cm) dan AC adalah salah satu sisi siku-siku (5 cm).',
        latex: 'BC = \\sqrt{AB^2 - AC^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}',
      },
      {
        title: 'Langkah 2: Identifikasi Depan, Samping, dan Miring terhadap sudut β di B',
        description:
          'Karena β di titik B, sisi di depannya adalah AC = 5 cm (Depan), sisi yang mengapit β adalah BC = 12 cm (Samping), dan AB = 13 cm (Miring).',
      },
      {
        title: 'Langkah 3: Hitung csc β, sec β, dan cot β',
        description: 'Gunakan definisi kebalikan dari sin, cos, dan tan.',
        latex:
          '\\csc \\beta = \\frac{\\text{Miring}}{\\text{Depan}} = \\frac{13}{5} = 2{,}6 \\\\[6pt] \\sec \\beta = \\frac{\\text{Miring}}{\\text{Samping}} = \\frac{13}{12} \\approx 1{,}0833 \\\\[6pt] \\cot \\beta = \\frac{\\text{Samping}}{\\text{Depan}} = \\frac{12}{5} = 2{,}4',
      },
    ],
    finalAnswer: 'csc β = 13/5 (2,6), sec β = 13/12 (≈ 1,0833), dan cot β = 12/5 (2,4).',
  },
  {
    id: 'ex3',
    number: 3,
    category: 'Sudut Istimewa — Konstruksi Atap',
    title: 'Menghitung Tinggi Rangka Atap dengan Sudut 30°',
    problem:
      'Sebuah rangka kuda-kuda atap baja ringan memiliki panjang kaso (sisi miring) 8 meter dengan sudut kemiringan 30° terhadap balok datar. Hitunglah tinggi tiang puncak atap (t) dan panjang setengah bentang datar (x).',
    diagram: {
      vertexA: 'A',
      vertexB: 'B',
      vertexC: 'C',
      refAngleVertex: 'A',
      thetaLabel: '30°',
      sideABLabel: '8 m',
      sideBCLabel: 't = ?',
      sideACLabel: 'x = ?',
      angleA: 30,
    },
    steps: [
      {
        title: 'Langkah 1: Modelkan ke dalam segitiga siku-siku',
        description:
          'Kaso sepanjang 8 m menjadi Sisi Miring, tinggi tiang puncak (t) menjadi Sisi Depan sudut 30°, dan setengah bentang datar (x) menjadi Sisi Samping sudut 30°.',
      },
      {
        title: 'Langkah 2: Hitung tinggi t menggunakan perbandingan sin 30°',
        description: 'Karena diketahui Miring dan dicari Depan, gunakan SinDeMi.',
        latex:
          '\\sin 30^\\circ = \\frac{t}{8} \\implies \\frac{1}{2} = \\frac{t}{8} \\implies t = 8 \\times \\frac{1}{2} = 4\\text{ m}',
      },
      {
        title: 'Langkah 3: Hitung bentang datar x menggunakan perbandingan cos 30°',
        description: 'Karena diketahui Miring dan dicari Samping, gunakan CosSaMi.',
        latex:
          '\\cos 30^\\circ = \\frac{x}{8} \\implies \\frac{1}{2}\\sqrt{3} = \\frac{x}{8} \\implies x = 4\\sqrt{3}\\text{ m} \\approx 6{,}9282\\text{ m}',
      },
    ],
    finalAnswer: 'Tinggi rangka atap t = 4 m dan panjang bentang datar x = 4√3 m (≈ 6,9282 m).',
  },
  {
    id: 'ex4',
    number: 4,
    category: 'Vokasi Ketenagalistrikan',
    title: 'Menentukan Jangkauan Tinggi Tangga Teknisi Listrik',
    problem:
      'Seorang teknisi listrik SMK menyandarkan tangga sepanjang 6 meter pada dinding bengkel untuk memasang boks MCB. Tangga membentuk sudut 60° dengan lantai datar. Tentukan tinggi dinding yang dicapai ujung tangga (h) dan jarak kaki tangga ke dinding (d).',
    contextNote: 'Konteks K3: sudut tangga ideal berkisar 60°–75° agar tidak mudah tergelincir.',
    diagram: {
      vertexA: 'Lantai (A)',
      vertexB: 'Ujung Tangga (B)',
      vertexC: 'Sudut Dinding (C)',
      refAngleVertex: 'A',
      thetaLabel: '60°',
      sideABLabel: 'Tangga 6 m',
      sideBCLabel: 'h = ?',
      sideACLabel: 'd = ?',
      angleA: 60,
    },
    steps: [
      {
        title: 'Langkah 1: Petakan elemen nyata ke sisi segitiga siku-siku',
        description:
          'Tangga (6 m) = Sisi Miring, Tinggi dinding (h) = Sisi Depan sudut 60°, Jarak kaki ke dinding (d) = Sisi Samping sudut 60°.',
      },
      {
        title: 'Langkah 2: Hitung tinggi dinding (h) dengan sin 60°',
        description: 'Ingat nilai sudut istimewa sin 60° = ½√3.',
        latex:
          '\\sin 60^\\circ = \\frac{h}{6} \\implies h = 6 \\times \\frac{1}{2}\\sqrt{3} = 3\\sqrt{3}\\text{ m} \\approx 5{,}1962\\text{ m}',
      },
      {
        title: 'Langkah 3: Hitung jarak kaki tangga ke dinding (d) dengan cos 60°',
        description: 'Ingat nilai sudut istimewa cos 60° = ½.',
        latex:
          '\\cos 60^\\circ = \\frac{d}{6} \\implies d = 6 \\times \\frac{1}{2} = 3\\text{ m}',
      },
    ],
    finalAnswer:
      'Ujung tangga mencapai ketinggian 3√3 m (≈ 5,1962 m) dengan jarak kaki tangga ke dinding tepat 3 m.',
  },
  {
    id: 'ex5',
    number: 5,
    category: 'Vokasi Geomatika / Survei Lapangan',
    title: 'Mengukur Tinggi Menara Pemancar Menggunakan Klinometer',
    problem:
      'Siswa jurusan Geomatika mengukur tinggi tiang pemancar Wi-Fi sekolah dari jarak mendatar 20 meter. Klinometer dipegang setinggi mata pengamat yaitu 1,6 meter di atas tanah, dan terbaca sudut elevasi 45° ke puncak tiang. Berapakah tinggi total tiang pemancar tersebut?',
    diagram: {
      vertexA: 'Pengamat (A)',
      vertexB: 'Puncak Tiang (B)',
      vertexC: 'Garis Mata (C)',
      refAngleVertex: 'A',
      thetaLabel: '45°',
      sideABLabel: 'Garis pandang',
      sideBCLabel: 'y = ?',
      sideACLabel: '20 m',
      angleA: 45,
    },
    steps: [
      {
        title: 'Langkah 1: Identifikasi sisi pada segitiga pandang',
        description:
          'Jarak datar ke tiang (20 m) = Sisi Samping sudut 45°. Ketinggian tiang di atas garis mata (y) = Sisi Depan sudut 45°.',
      },
      {
        title: 'Langkah 2: Hitung tinggi bagian atas tiang (y) dengan tan 45°',
        description: 'Karena diketahui Samping dan dicari Depan, gunakan TanDeSa (tan 45° = 1).',
        latex: '\\tan 45^\\circ = \\frac{y}{20} \\implies 1 = \\frac{y}{20} \\implies y = 20\\text{ m}',
      },
      {
        title: 'Langkah 3: Tambahkan tinggi mata pengamat',
        description: 'Tinggi total tiang adalah tinggi y ditambah tinggi mata pengamat dari permukaan tanah (1,6 m).',
        latex: 'T_{\\text{total}} = y + 1{,}6 = 20 + 1{,}6 = 21{,}6\\text{ m}',
      },
    ],
    finalAnswer: 'Tinggi total tiang pemancar Wi-Fi adalah 21,6 meter.',
  },
];

export interface GlossaryItem {
  term: string;
  symbol?: string;
  definition: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Segitiga Siku-Siku',
    symbol: '∠C = 90°',
    definition:
      'Segitiga yang salah satu sudut dalamnya tepat 90° (tegak lurus). Dua sudut lainnya selalu merupakan sudut lancip yang jumlahnya 90°.',
  },
  {
    term: 'Sisi Miring (Hipotenusa)',
    symbol: 'r / c',
    definition:
      'Sisi terpanjang pada segitiga siku-siku yang selalu terletak tepat di hadapan sudut siku-siku (90°). Posisinya tidak pernah berubah meskipun sudut acuan berpindah.',
  },
  {
    term: 'Sisi Depan (Opposite)',
    symbol: 'y / de',
    definition:
      'Sisi siku-siku yang terletak tepat di hadapan (berseberangan dengan) sudut lancip acuan θ. Akan tertukar dengan sisi samping jika sudut acuan dipindahkan.',
  },
  {
    term: 'Sisi Samping (Adjacent)',
    symbol: 'x / sa',
    definition:
      'Sisi siku-siku yang mengapit (menempel pada) sudut acuan θ bersama sisi miring.',
  },
  {
    term: 'Sinus (sin)',
    symbol: 'sin θ = Depan / Miring',
    definition:
      'Perbandingan antara panjang sisi depan sudut θ terhadap sisi miring segitiga siku-siku (SinDeMi).',
  },
  {
    term: 'Kosinus (cos)',
    symbol: 'cos θ = Samping / Miring',
    definition:
      'Perbandingan antara panjang sisi samping sudut θ terhadap sisi miring segitiga siku-siku (CosSaMi).',
  },
  {
    term: 'Tangen (tan)',
    symbol: 'tan θ = Depan / Samping',
    definition:
      'Perbandingan antara panjang sisi depan terhadap sisi samping sudut θ (TanDeSa). Nilai tan 90° tidak terdefinisi karena pembagian dengan nol.',
  },
  {
    term: 'Kosekan, Sekan, Kotangen (csc, sec, cot)',
    symbol: 'csc, sec, cot',
    definition:
      'Tiga perbandingan kebalikan trigonometri: csc θ = 1/sin θ, sec θ = 1/cos θ, dan cot θ = 1/tan θ.',
  },
  {
    term: 'Sudut Istimewa',
    symbol: '0°, 30°, 45°, 60°, 90°',
    definition:
      'Sudut-sudut yang nilai perbandingan trigonometrinya dapat dinyatakan dalam bentuk bilangan rasional atau bentuk akar sederhana tanpa kalkulator.',
  },
  {
    term: 'Sudut Elevasi',
    symbol: 'θ elevasi',
    definition:
      'Sudut yang dibentuk oleh garis pandang pengamat ke arah atas (puncak objek) dengan garis horizontal sejajar mata.',
  },
  {
    term: 'Teorema Pythagoras',
    symbol: 'a² + b² = c²',
    definition:
      'Kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi siku-sikunya. Sering dipakai mencari sisi yang belum diketahui sebelum menghitung rasio trigonometri.',
  },
];
