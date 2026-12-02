import type { TheoryModule } from './theoryTypes'

export const THEORY_MODULES_1_TO_3: TheoryModule[] = [
  {
    id: 'theory-01',
    number: 'MODULE 01',
    title: 'BASIC MUSIC THEORY',
    subtitle: 'Fondasi Bahasa Musik dan Unsur Pembentuk Karya',
    level: 'Beginner',
    description:
      'Memahami hakikat musik, unsur-unsur pembentuknya, hingga cara membaca notasi dasar sebagai bahasa universal musisi.',
    topics: [
      {
        id: 't-m1-1',
        title: 'Pengertian Musik',
        definition:
          'Musik adalah seni mengorganisasikan bunyi dan keheningan (silence) dalam ruang waktu secara terstruktur untuk menciptakan ekspresi, estetika, dan komunikasi emosional.',
        detailedExplanation: [
          'Berbeda dengan suara acak atau kebisingan (noise), musik memiliki keteraturan frekuensi (pitch), durasi waktu (ritme), warna suara (timbre), dan intensitas (dinamika).',
          'Setiap karya musik yang kita dengar—mulai dari petikan gitar akustik sederhana hingga simfoni orkestra—dibangun dari keterkaitan antara bunyi yang terdengar dan ruang jeda di antaranya.',
        ],
        formula: 'Musik = Bunyi Terorganisir (Pitch + Ritme + Harmoni + Timbre + Dinamika) + Ruang Waktu',
        musicalExample: {
          description: 'Motif nada C Mayor naik (C4 - E4 - G4 - C5) yang menunjukkan keteraturan frekuensi dan waktu.',
          notesLabel: 'C4 · E4 · G4 · C5',
          sampleMidis: [60, 64, 67, 72],
        },
        visualType: 'soundwave',
        visualCaption: 'Gelombang bunyi periodik (nada musik) dibanding keheningan dan jeda ritmis.',
        guitarApplication:
          'Saat memetik senar 5 fret 3 (nada C3), senar bergetar stabil pada ~130,8 Hz sehingga terdengar sebagai nada musikal yang jelas.',
        conclusion:
          'Memahami musik berarti memahami bagaimana bunyi dan keheningan bekerja bersama untuk menyampaikan rasa.',
        miniQuiz: {
          question: 'Apa yang membedakan musik dari sekadar kebisingan acak?',
          options: [
            'Musik selalu dimainkan dengan volume sangat keras',
            'Musik adalah pengorganisasian bunyi dan keheningan secara terstruktur dalam waktu',
            'Musik hanya boleh menggunakan alat musik berdawai',
          ],
          correctIndex: 1,
          explanation: 'Musik mengorganisasikan bunyi (pitch, ritme, dinamika, timbre) dan keheningan dalam struktur waktu.',
        },
      },
      {
        id: 't-m1-2',
        title: 'Unsur-Unsur Musik',
        definition:
          'Unsur-unsur musik adalah komponen dasar yang menyusun sebuah komposisi, terutama melodi, harmoni, ritme, tempo, dinamika, timbre, dan bentuk (form).',
        detailedExplanation: [
          'Jika diibaratkan sebagai arsitektur bangunan, ritme dan tempo adalah fondasi waktunya, melodi adalah garis desain yang paling mudah diingat, harmoni memberi kedalaman ruang, dinamika memberi nyawa emosi, dan timbre menjadi warna catnya.',
          'Seorang gitaris yang memahami ketujuh unsur ini tidak hanya menghafal bentuk jari, tetapi tahu kapan harus bermain lembut, mengaksentuasi ketukan, atau memilih voicing chord yang tepat.',
        ],
        formula: 'Komposisi Utuh = Melodi (Horizontal) + Harmoni (Vertikal) + Ritme/Tempo (Waktu) + Dinamika & Timbre (Ekspresi)',
        musicalExample: {
          description: 'Akor C Major yang dimainkan serempak lalu diikuti garis melodi naik.',
          notesLabel: 'Harmoni C + Melodi E-F-G',
          sampleMidis: [48, 52, 55, 64, 65, 67],
        },
        visualType: 'elements',
        visualCaption: 'Peta keterkaitan antar unsur utama pembentuk sebuah lagu.',
        guitarApplication:
          'Dalam satu lagu gitar akustik, tangan kanan mengendalikan ritme, tempo, dinamika, dan timbre (posisi petik dekat bridge vs soundhole), sementara tangan kiri membentuk melodi dan harmoni.',
        conclusion:
          'Semua unsur musik saling bekerja sama secara simultan untuk membentuk pengalaman mendengarkan yang utuh.',
        miniQuiz: {
          question: 'Manakah yang merupakan dimensi vertikal (bunyi serempak) dalam musik?',
          options: ['Tempo', 'Harmoni', 'Timbre'],
          correctIndex: 1,
          explanation: 'Harmoni terjadi secara vertikal ketika dua atau lebih nada berbunyi bersamaan.',
        },
      },
      {
        id: 't-m1-3',
        title: 'Melodi',
        definition:
          'Melodi adalah rangkaian nada tunggal yang bergerak naik, turun, atau mendatar secara berurutan (horizontal) membentuk satu kesatuan frasa musikal.',
        detailedExplanation: [
          'Melodi adalah bagian lagu yang paling sering kita nyanyikan atau senandungkan. Pergerakannya dibentuk oleh kombinasi tinggi-rendah nada (pitch) dan panjang-pendek ketukan (ritme).',
          'Gerakan melodi bisa melangkah berdekatan (stepwise / conjunct) atau melompat antar interval lebar (leap / disjunct) untuk menciptakan klimaks emosional.',
        ],
        formula: 'Melodi = Urutan Pitch (Stepwise / Leap) + Pola Ritmis',
        musicalExample: {
          description: 'Frasa melodi sederhana pada tangga nada C Mayor: C - D - E - G - E.',
          notesLabel: 'C4 · D4 · E4 · G4 · E4',
          sampleMidis: [60, 62, 64, 67, 64],
        },
        visualType: 'melody',
        visualCaption: 'Kontur melodi yang naik menuju puncak lalu turun kembali secara seimbang.',
        guitarApplication:
          'Pada gitar, melodi dimainkan melalui permainan lead guitar, riff vokal, atau melodi atas dalam aransemen fingerstyle.',
        conclusion:
          'Melodi yang kuat memadukan arah kontur yang jelas dengan ritme yang mudah diingat.',
        miniQuiz: {
          question: 'Apa sebutan untuk gerakan melodi yang berpindah ke nada berdekatan secara bertahap?',
          options: ['Stepwise (Conjunct)', 'Disjunct Leap', 'Arpeggio Chord'],
          correctIndex: 0,
          explanation: 'Stepwise (conjunct motion) berarti nada bergerak bertahap ke nada tangga nada berikutnya.',
        },
      },
      {
        id: 't-m1-4',
        title: 'Harmoni',
        definition:
          'Harmoni adalah gabungan dua nada atau lebih yang dibunyikan secara bersamaan (vertikal) untuk menciptakan chord, kedalaman suara, serta alur ketegangan dan resolusi.',
        detailedExplanation: [
          'Jika melodi berjalan secara horizontal dari waktu ke waktu, harmoni bekerja secara vertikal pada satu titik waktu untuk menopang melodi tersebut.',
          'Harmoni dibagi menjadi konsonan (terdengar stabil dan nyaman, seperti C Major) dan disonan (memiliki ketegangan yang menuntut penyelesaian, seperti G7 menuju C).',
        ],
        formula: 'Harmoni = Kombinasi Nada Simultan (Interval -> Triad -> Extended Chord)',
        musicalExample: {
          description: 'Bunyi harmonis triad C Major (C - E - G) dimainkan bersamaan.',
          notesLabel: 'C4 + E4 + G4 (Simultan)',
          sampleMidis: [60, 64, 67],
          playAsChord: true,
        },
        visualType: 'harmony',
        visualCaption: 'Lapisan nada vertikal yang menyatu membentuk struktur harmoni chord.',
        guitarApplication:
          'Ketika Anda melakukan strumming pada chord G atau Am7, seluruh senar bergetar bersamaan menciptakan lapisan harmoni yang kaya.',
        conclusion:
          'Harmoni memberi konteks emosional bagi sebuah melodi—apakah terdengar cerah, sendu, tegang, atau lega.',
        miniQuiz: {
          question: 'Mengapa chord Dominant 7th (seperti G7) terasa ingin berpindah ke chord C?',
          options: [
            'Karena tempo lagu otomatis bertambah',
            'Karena mengandung interval disonan (tritone) yang mencari resolusi konsonan',
            'Karena hanya memiliki dua nada',
          ],
          correctIndex: 1,
          explanation: 'Ketegangan harmonis dari tritone pada G7 (B dan F) secara alami resolves menuju C dan E pada chord C Major.',
        },
      },
      {
        id: 't-m1-5',
        title: 'Ritme',
        definition:
          'Ritme adalah pola panjang-pendek durasi bunyi dan tanda diam yang tersusun di atas ketukan dasar (beat) dan birama (meter).',
        detailedExplanation: [
          'Ritme menentukan kapan sebuah nada dimulai, berapa lama ditahan, dan di mana aksen diletakkan. Tanpa ritme yang jelas, nada-nada terbaik sekalipun akan terdengar kehilangan arah.',
          'Dalam musik populer, birama 4/4 membagi musik menjadi bar berisi 4 ketukan, dengan nilai not seperti whole note (4 ketuk), half note (2 ketuk), quarter note (1 ketuk), dan eighth note (1/2 ketuk).',
        ],
        formula: '1 Whole Note (4 ketuk) = 2 Half Notes = 4 Quarter Notes = 8 Eighth Notes',
        musicalExample: {
          description: 'Pola ketukan 4/4 dengan penekanan beat 1 dan beat 3 pada nada E.',
          notesLabel: 'Beat 1 · 2 · 3 · 4',
          sampleMidis: [52, 52, 52, 52],
        },
        visualType: 'rhythm',
        visualCaption: 'Subdivisi ritme 4/4 dari whole note hingga eighth note.',
        guitarApplication:
          'Pola strumming (Down-Up) dan ketepatan palm muting di tangan kanan merupakan wujud langsung dari penguasaan ritme pada gitar.',
        conclusion:
          'Ritme adalah penggerak energi dan groove dalam setiap permainan musik.',
        miniQuiz: {
          question: 'Berapa jumlah quarter note (not 1/4) yang dapat masuk ke dalam satu bar birama 4/4?',
          options: ['2', '4', '8'],
          correctIndex: 1,
          explanation: 'Angka 4 di atas menandakan 4 ketukan per bar, dan angka 4 di bawah menandakan nilai 1 ketukan adalah quarter note.',
        },
      },
      {
        id: 't-m1-6',
        title: 'Tempo',
        definition:
          'Tempo adalah kecepatan ketukan (beat) dalam sebuah karya musik, yang diukur secara presisi menggunakan satuan BPM (Beats Per Minute).',
        detailedExplanation: [
          'Sebagai contoh, 60 BPM berarti terdapat 60 ketukan dalam satu menit (tepat 1 ketukan per detik), sedangkan 120 BPM berarti 2 ketukan setiap detik.',
          'Selain angka BPM, partitur musik juga sering memakai istilah tempo tradisional Italia seperti Largo (lambat khidmat), Andante (kecepatan berjalan), Moderato (sedang), Allegro (cepat ceria), dan Presto (sangat cepat).',
        ],
        formula: 'BPM = Jumlah Ketukan / 60 Detik | 60 BPM = 1 Beat per Detik',
        musicalExample: {
          description: 'Empat nada bertempo sedang (~100 BPM) yang stabil dan teratur.',
          notesLabel: 'Quarter Pulse (Andante/Moderato)',
          sampleMidis: [60, 62, 64, 65],
        },
        visualType: 'tempo',
        visualCaption: 'Spektrum tempo dari Largo (40-60 BPM) hingga Presto (168+ BPM).',
        guitarApplication:
          'Berlatih teknik gitar baru selalu disarankan pada tempo lambat (60–75 BPM) dengan Digital Metronome sebelum menaikkan kecepatan.',
        conclusion:
          'Tempo menjaga konsistensi denyut nadi sebuah lagu dari awal hingga akhir.',
        miniQuiz: {
          question: 'Jika sebuah lagu memiliki tempo 120 BPM, berapa ketukan yang terjadi dalam 30 detik?',
          options: ['30 ketukan', '60 ketukan', '120 ketukan'],
          correctIndex: 1,
          explanation: '120 ketukan per 60 detik berarti dalam 30 detik (setengah menit) terdapat 60 ketukan.',
        },
      },
      {
        id: 't-m1-7',
        title: 'Dinamika',
        definition:
          'Dinamika adalah tingkat keras-lembutnya suara yang dimainkan serta perubahannya secara bertahap maupun mendadak untuk membangun emosi musik.',
        detailedExplanation: [
          'Dinamika membuat musik terasa hidup dan bernapas. Tanpa dinamika, permainan instrumen terdengar datar seperti robot.',
          'Istilah standar dinamika meliputi pp (pianissimo / sangat lembut), p (piano / lembut), mp/mf (agak lembut/agak keras), f (forte / keras), ff (fortissimo / sangat keras), serta crescendo (semakin keras) dan decrescendo (semakin lembut).',
        ],
        formula: 'Spektrum Dinamika: pp < p < mp < mf < f < ff | Crescendo (<) & Decrescendo (>)',
        musicalExample: {
          description: 'Nada berulang yang menggambarkan kenaikan intensitas suara.',
          notesLabel: 'p -> mf -> f',
          sampleMidis: [64, 64, 64, 64],
        },
        visualType: 'dynamics',
        visualCaption: 'Kurva crescendo (menguat) dan decrescendo (melembut) sepanjang frasa musik.',
        guitarApplication:
          'Gitaris mengatur dinamika dengan kekuatan petikan jari/pick, memilih petikan jari lembut di verse dan strumming tegas di chorus.',
        conclusion:
          'Dinamika adalah alat paling kuat untuk menciptakan kontras dramatis antara bagian lagu yang intim dan klimaks.',
        miniQuiz: {
          question: 'Apa arti tanda dinamika "Crescendo" dalam musik?',
          options: [
            'Volume suara berangsur-angsur menjadi semakin keras',
            'Tempo lagu mendadak berhenti',
            'Semua nada dimainkan lebih cepat dua kali lipat',
          ],
          correctIndex: 0,
          explanation: 'Crescendo (<) berarti intensitas suara meningkat secara bertahap dari lembut ke keras.',
        },
      },
      {
        id: 't-m1-8',
        title: 'Timbre',
        definition:
          'Timbre (warna suara / tone color) adalah karakteristik unik bunyi suatu instrumen yang membedakannya dari instrumen lain meski memainkan nada dan volume yang sama.',
        detailedExplanation: [
          'Mengapa nada A4 (440 Hz) pada gitar akustik terdengar berbeda dari A4 pada piano, biola, atau gitar elektrik distorsi? Jawabannya adalah perbedaan komposisi overtone (harmonik alami) serta profil serangan dan peluruhan bunyi (attack, decay, sustain, release).',
          'Setiap material kayu, jenis senar, bentuk ruang resonansi, dan cara memetik memengaruhi spektrum harmonik yang membentuk timbre.',
        ],
        formula: 'Timbre = Frekuensi Fundamental + Rasio Overtones (Harmonics) + Envelope (ADSR)',
        musicalExample: {
          description: 'Nada A4 (440 Hz) sebagai frekuensi fundamental yang dapat memiliki warna suara berbeda tiap instrumen.',
          notesLabel: 'A4 = 440 Hz Fundamental',
          sampleMidis: [69, 69],
        },
        visualType: 'timbre',
        visualCaption: 'Perbandingan bentuk gelombang kompleks overtone yang menciptakan karakter tone unik.',
        guitarApplication:
          'Memetik gitar dekat bridge menghasilkan timbre tajam dan twangy (banyak harmonik tinggi), sedangkan memetik di atas fretboard menghasilkan timbre bulat dan hangat.',
        conclusion:
          'Mengendalikan timbre membuat gitaris mampu mengekspresikan suasana suara yang jauh lebih beragam.',
        miniQuiz: {
          question: 'Mengapa gitar akustik dan piano terdengar berbeda saat memainkan nada C4 yang sama?',
          options: [
            'Karena frekuensinya berbeda jauh',
            'Karena perbedaan komposisi overtone dan amplop suara (Timbre)',
            'Karena piano tidak memiliki nada C4',
          ],
          correctIndex: 1,
          explanation: 'Frekuensi dasarnya sama, tetapi rasio harmonik (overtone) dan cara bunyi dihasilkan membentuk timbre yang berbeda.',
        },
      },
      {
        id: 't-m1-9',
        title: 'Notasi Musik',
        definition:
          'Notasi musik adalah sistem penulisan simbolik untuk mendokumentasikan tinggi nada, durasi ritme, tanda ekspresi, hingga posisi jari agar karya musik dapat dibaca dan dimainkan ulang.',
        detailedExplanation: [
          'Terdapat dua sistem notasi utama yang paling penting bagi gitaris: Notasi Balok (Standard Staff Notation) yang menggunakan 5 garis paranada, kunci nada (Treble Clef), tanda birama, dan bentuk not; serta Tablature (TAB) yang khusus memetakan 6 garis senar gitar dengan angka fret.',
          'Menguasai keduanya memberi keunggulan ganda: TAB sangat cepat untuk melihat posisi jari di fretboard, sedangkan notasi balok menyampaikan ritme dan teori musik secara universal lintas instrumen.',
        ],
        formula: 'Staff Notation (5 Garis Paranada + Clef + Ritme) & Guitar TAB (6 Garis Senar + Angka Fret)',
        musicalExample: {
          description: 'Nada-nada senar terbuka gitar dalam urutan naik: E - A - D - G - B - E.',
          notesLabel: 'E2 · A2 · D3 · G3 · B3 · E4',
          sampleMidis: [40, 45, 50, 55, 59, 64],
        },
        visualType: 'notation',
        visualCaption: 'Lima garis paranada (Treble Clef) berdampingan dengan struktur enam garis Guitar TAB.',
        guitarApplication:
          'Dalam partitur gitar modern, notasi balok diletakkan di atas TAB sehingga gitaris bisa membaca tinggi nada sekaligus mengetahui fret tepatnya.',
        conclusion:
          'Notasi musik adalah jembatan yang menghubungkan ide musikal di kepala dengan jari dan sesama musisi.',
        miniQuiz: {
          question: 'Pada Guitar Tablature (TAB), angka "0" di atas sebuah garis berarti...',
          options: [
            'Senar tidak boleh dibunyikan',
            'Senar dibunyikan terbuka (open string) tanpa menekan fret',
            'Tekan fret ke-10',
          ],
          correctIndex: 1,
          explanation: 'Angka 0 pada TAB menunjukkan open string, sedangkan angka 1, 2, 3, dst. menunjukkan nomor fret yang ditekan.',
        },
      },
    ],
  },
  {
    id: 'theory-02',
    number: 'MODULE 02',
    title: 'MUSICAL NOTES',
    subtitle: '12 Nada Kromatik, Tanda Kromatis, dan Hubungan Interval',
    level: 'Beginner',
    description:
      'Membedah sistem 12 nada dalam musik Barat: natural notes, sharp (#), flat (b), enharmonic, serta jarak interval semitone dan whole tone.',
    topics: [
      {
        id: 't-m2-1',
        title: '12 Nada dalam Musik',
        definition:
          'Sistem musik Barat modern membagi satu oktaf menjadi tepat 12 nada berjarak sama (12-Tone Equal Temperament) sebelum berulang kembali pada oktaf berikutnya.',
        detailedExplanation: [
          'Ke-12 nada tersebut terdiri dari 7 nada natural (C, D, E, F, G, A, B) dan 5 nada kromatis di antaranya (C#/Db, D#/Eb, F#/Gb, G#/Ab, A#/Bb).',
          'Setelah nada ke-12 (B), nada berikutnya kembali ke C pada frekuensi dua kali lipat lebih tinggi (1 oktaf di atasnya). Seluruh lagu, scale, dan chord di dunia musik populer dirangkai dari 12 nada ini.',
        ],
        formula: '12 Nada Kromatik: C - C# - D - D# - E - F - F# - G - G# - A - A# - B - (C Oktaf)',
        musicalExample: {
          description: 'Urutan 12 nada kromatik lengkap dari C4 hingga C5.',
          notesLabel: 'C4 -> C5 (12 Semitones)',
          sampleMidis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72],
        },
        visualType: 'chromatic',
        visualCaption: 'Lingkaran 12 nada kromatik yang berulang setiap satu oktaf (12 fret pada gitar).',
        guitarApplication:
          'Setiap perpindahan 1 fret pada satu senar gitar sama dengan berpindah 1 nada pada urutan 12 nada kromatik. Fret ke-12 selalu bernada sama dengan open string (1 oktaf lebih tinggi).',
        conclusion:
          'Menghafal urutan 12 nada adalah kunci utama untuk menemukan nada apa pun di seluruh leher gitar.',
        miniQuiz: {
          question: 'Setelah nada B, nada berikutnya dalam urutan naik 1 semitone adalah...',
          options: ['B# (sama dengan D)', 'C pada oktaf lebih tinggi', 'A#'],
          correctIndex: 1,
          explanation: 'Di antara B dan C tidak ada nada sisipan; jarak B ke C adalah tepat 1 semitone.',
        },
      },
      {
        id: 't-m2-2',
        title: 'Natural Notes',
        definition:
          'Natural notes adalah tujuh nada murni tanpa tanda sharp (#) atau flat (b), yaitu A, B, C, D, E, F, dan G.',
        detailedExplanation: [
          'Pada instrumen piano, ketujuh natural notes ini diwakili oleh tuts putih. Perhatikan jarak di antara mereka tidak semuanya sama: sebagian besar berjarak 2 semitone (Whole Tone), namun pasangan E–F dan B–C hanya berjarak 1 semitone (Semitone).',
          'Mengingat pengecualian E–F dan B–C sangat penting karena tidak ada nada E# atau B# sebagai tuts hitam standar.',
        ],
        formula: 'A - B -(1/2)- C - D - E -(1/2)- F - G - A',
        musicalExample: {
          description: 'Tujuh nada natural dimulai dari C hingga oktaf C.',
          notesLabel: 'C · D · E · F · G · A · B · C',
          sampleMidis: [60, 62, 64, 65, 67, 69, 71, 72],
        },
        visualType: 'naturals',
        visualCaption: 'Pola natural notes dengan jarak semitone alami antara E-F dan B-C.',
        guitarApplication:
          'Pada senar 5 (open A): A (fret 0) -> B (fret 2) -> C (fret 3) -> D (fret 5) -> E (fret 7) -> F (fret 8) -> G (fret 10) -> A (fret 12).',
        conclusion:
          'Hafalkan bahwa B–C dan E–F hanya terpaut 1 fret pada gitar, sementara pasangan natural lainnya terpaut 2 fret.',
        miniQuiz: {
          question: 'Pasangan natural notes manakah yang hanya berjarak 1 fret (1 semitone) pada gitar?',
          options: ['C-D dan G-A', 'E-F dan B-C', 'D-E dan A-B'],
          correctIndex: 1,
          explanation: 'Dalam musik, pasangan B–C dan E–F secara alami hanya terpaut 1 semitone (1 fret).',
        },
      },
      {
        id: 't-m2-3',
        title: 'Sharp (#)',
        definition:
          'Tanda Sharp (#) berfungsi menaikkan tinggi sebuah nada sebesar 1 semitone (setengah nada / 1 fret lebih tinggi ke arah body gitar).',
        detailedExplanation: [
          'Jika nada C dinaikkan setengah nada dengan tanda sharp, ia menjadi C# (C-sharp). Secara fisik pada gitar, posisinya bergeser 1 fret lebih tinggi menuju soundhole/pickup.',
          'Sharp umum digunakan pada tangga nada yang memiliki tanda mula kres seperti G Mayor (1#: F#), D Mayor (2#: F#, C#), dan A Mayor (3#: F#, C#, G#).',
        ],
        formula: 'Nada + # = +1 Semitone (+1 Fret ke arah Bridge)',
        musicalExample: {
          description: 'Perbandingan nada F4 menuju F#4 (naik 1 semitone).',
          notesLabel: 'F4 -> F#4',
          sampleMidis: [65, 66],
        },
        visualType: 'sharp-flat',
        visualCaption: 'Pergeseran tanda Sharp (#) menaikkan nada setengah langkah (+1 fret).',
        guitarApplication:
          'Jika chord F Major barre berada di fret 1, menggeser bentuk jari yang sama ke fret 2 menghasilkan F# Major.',
        conclusion:
          'Sharp selalu berarti naik setengah nada (+1 semitone).',
        miniQuiz: {
          question: 'Nada apakah yang terletak 1 fret di atas G (senar 6 fret 3)?',
          options: ['Gb', 'G#', 'F#'],
          correctIndex: 1,
          explanation: 'Naik 1 semitone (1 fret lebih tinggi) dari G menghasilkan G#.',
        },
      },
      {
        id: 't-m2-4',
        title: 'Flat (b)',
        definition:
          'Tanda Flat (b) berfungsi menurunkan tinggi sebuah nada sebesar 1 semitone (setengah nada / 1 fret lebih rendah ke arah headstock).',
        detailedExplanation: [
          'Jika nada B diturunkan setengah nada dengan tanda flat, ia menjadi Bb (B-flat). Pada gitar, Anda bergeser 1 fret ke arah nut/headstock.',
          'Tanda flat umum muncul pada tangga nada seperti F Mayor (1b: Bb) dan Bb Mayor (2b: Bb, Eb), serta sangat sering dipakai untuk menuliskan interval minor seperti b3, b5, dan b7.',
        ],
        formula: 'Nada + b = -1 Semitone (-1 Fret ke arah Nut/Headstock)',
        musicalExample: {
          description: 'Perbandingan nada B4 turun menjadi Bb4 (-1 semitone).',
          notesLabel: 'B4 -> Bb4',
          sampleMidis: [71, 70],
        },
        visualType: 'sharp-flat',
        visualCaption: 'Pergeseran tanda Flat (b) menurunkan nada setengah langkah (-1 fret).',
        guitarApplication:
          'Penurunan setengah nada pada formula chord seperti 1 - b3 - 5 berarti nada ke-3 diturunkan 1 fret menjadi minor 3rd.',
        conclusion:
          'Flat selalu berarti turun setengah nada (-1 semitone).',
        miniQuiz: {
          question: 'Jika nada E diturunkan 1 semitone, apa nama nadanya?',
          options: ['E#', 'Eb', 'F'],
          correctIndex: 1,
          explanation: 'Menurunkan nada E sebesar 1 semitone menghasilkan Eb (E-flat).',
        },
      },
      {
        id: 't-m2-5',
        title: 'Enharmonic Notes',
        definition:
          'Enharmonic notes adalah dua nama nada yang berbeda penulisannya tetapi memiliki tinggi nada (pitch/frekuensi) yang persis sama dalam sistem Equal Temperament.',
        detailedExplanation: [
          'Contoh klasik enharmonic adalah C# dan Db: naik setengah nada dari C menghasilkan frekuensi yang sama dengan turun setengah nada dari D. Demikian pula F# = Gb, G# = Ab, A# = Bb, dan D# = Eb.',
          'Pemilihan penamaan bergantung pada konteks tangga nada agar setiap huruf A–G hanya muncul satu kali dalam satu scale diatonik. Misalnya, dalam tangga nada F Major kita menulis Bb (bukan A#) karena huruf A sudah terpakai.',
        ],
        formula: 'C# = Db | D# = Eb | F# = Gb | G# = Ab | A# = Bb',
        musicalExample: {
          description: 'Nada C#4 dan Db4 memiliki frekuensi identik (277.18 Hz).',
          notesLabel: 'C#4 ≡ Db4',
          sampleMidis: [61, 61],
        },
        visualType: 'chromatic',
        visualCaption: 'Setiap posisi nada kromatik memiliki dua nama enharmonic tergantung konteks tangga nada.',
        guitarApplication:
          'Fret ke-4 pada senar 6 bisa disebut G# (dalam tangga nada E Mayor) atau Ab (dalam tangga nada Eb Mayor)—posisi jarinya tepat sama.',
        conclusion:
          'Enharmonic memudahkan pembacaan tangga nada dan akor sesuai aturan ejaan harmoni yang tepat.',
        miniQuiz: {
          question: 'Nada enharmonic dari A# adalah...',
          options: ['Ab', 'Bb', 'B#'],
          correctIndex: 1,
          explanation: 'Naik setengah nada dari A (A#) sama tingginya dengan turun setengah nada dari B (Bb).',
        },
      },
      {
        id: 't-m2-6',
        title: 'Interval Nada',
        definition:
          'Interval adalah jarak tinggi-rendah antara dua nada, baik dimainkan berurutan (melodic interval) maupun bersamaan (harmonic interval).',
        detailedExplanation: [
          'Interval diberi nama berdasarkan jumlah langkah huruf (1st/Unison, 2nd, 3rd, 4th, 5th, 6th, 7th, 8th/Octave) dan kualitasnya (Perfect, Major, Minor, Augmented, Diminished).',
          'Mengenali bunyi dan bentuk interval di fretboard adalah rahasia memahami chord, scale, dan latihan pendengaran (ear training).',
        ],
        formula: 'Unison (0) · m2 (1) · M2 (2) · m3 (3) · M3 (4) · P4 (5) · TT (6) · P5 (7) · m6 (8) · M6 (9) · m7 (10) · M7 (11) · P8 (12)',
        musicalExample: {
          description: 'Interval Perfect 5th dari C4 ke G4 (7 semitone) yang sangat stabil dan kuat.',
          notesLabel: 'C4 -> G4 (Perfect 5th)',
          sampleMidis: [60, 67],
        },
        visualType: 'interval',
        visualCaption: 'Peta jarak semitone interval utama dihitung dari nada dasar (Root).',
        guitarApplication:
          'Bentuk Power Chord (misal C5: senar 5 fret 3 dan senar 4 fret 5) adalah penerapan langsung interval Perfect 5th di gitar.',
        conclusion:
          'Interval adalah unit bangunan dasar bagi seluruh melodi, tangga nada, dan akor.',
        miniQuiz: {
          question: 'Berapa jarak semitone untuk interval Major 3rd (seperti C ke E)?',
          options: ['3 semitone', '4 semitone', '5 semitone'],
          correctIndex: 1,
          explanation: 'Major 3rd berjarak 4 semitone (C -> C# -> D -> D# -> E). Minor 3rd berjarak 3 semitone.',
        },
      },
      {
        id: 't-m2-7',
        title: 'Semitone (Half Step)',
        definition:
          'Semitone (Half Step / H) adalah jarak nada terkecil dalam sistem tangga nada standar 12 nada Barat.',
        detailedExplanation: [
          'Pada piano, semitone adalah jarak dari satu tuts ke tuts tepat di sebelahnya (baik putih ke hitam maupun putih ke putih seperti E–F dan B–C).',
          'Setiap tangga nada dan rumus interval dapat dihitung presisi menggunakan jumlah semitone.',
        ],
        formula: '1 Semitone = 1 Half Step (H) = 1 Fret pada Gitar',
        musicalExample: {
          description: 'Langkah berurutan sejauh 1 semitone dari E4 ke F4.',
          notesLabel: 'E4 -> F4 (1 Semitone)',
          sampleMidis: [64, 65],
        },
        visualType: 'interval',
        visualCaption: 'Perpindahan satu fret bersebelahan pada satu senar merupakan jarak 1 semitone.',
        guitarApplication:
          'Menggeser jari dari fret 3 ke fret 4 pada senar mana pun berarti Anda naik tepat 1 semitone.',
        conclusion:
          'Semitone adalah satuan langkah terkecil untuk mengukur seluruh jarak nada di fretboard.',
        miniQuiz: {
          question: 'Satu semitone pada fretboard gitar setara dengan perpindahan sejauh...',
          options: ['1 fret', '2 fret', '3 fret'],
          correctIndex: 0,
          explanation: 'Setiap 1 fret pada gitar dirancang akurat untuk menaikkan atau menurunkan nada sebesar 1 semitone.',
        },
      },
      {
        id: 't-m2-8',
        title: 'Whole Tone (Whole Step)',
        definition:
          'Whole tone (Whole Step / W) adalah jarak nada yang setara dengan gabungan dua semitone.',
        detailedExplanation: [
          'Contoh whole tone adalah C ke D (melewati C#), D ke E (melewati D#), atau E ke F# (melewati F).',
          'Kombinasi Whole Tone (W) dan Semitone/Half Step (H) membentuk pola rumus semua tangga nada diatonik.',
        ],
        formula: '1 Whole Tone (W) = 2 Semitones = 2 Fret pada Gitar',
        musicalExample: {
          description: 'Langkah 1 Whole Tone dari C4 menuju D4.',
          notesLabel: 'C4 -> D4 (1 Whole Tone / 2 Semitones)',
          sampleMidis: [60, 62],
        },
        visualType: 'interval',
        visualCaption: 'Satu Whole Tone melompati satu fret di antaranya (jarak 2 fret).',
        guitarApplication:
          'Melompat dari fret 3 ke fret 5 di senar yang sama adalah jarak 1 Whole Tone (Major 2nd).',
        conclusion:
          'Mengenali kombinasi W (2 fret) dan H (1 fret) membuat Anda bisa memainkan scale apa pun secara instan.',
        miniQuiz: {
          question: 'Berapa fret yang ditempuh untuk bergerak sejauh 1 Whole Tone?',
          options: ['1 fret', '2 fret', '4 fret'],
          correctIndex: 1,
          explanation: '1 Whole Tone terdiri dari 2 semitone, sehingga berjarak 2 fret pada gitar.',
        },
      },
    ],
  },
  {
    id: 'theory-03',
    number: 'MODULE 03',
    title: 'MUSICAL SCALES',
    subtitle: 'Tangga Nada Mayor, Minor, Pentatonik, Blues, dan Modes',
    level: 'Intermediate',
    description:
      'Mempelajari arsitektur tujuh tangga nada paling esensial dalam musik modern beserta karakter emosional dan aplikasinya pada fretboard gitar.',
    topics: [
      {
        id: 't-m3-1',
        title: 'Major Scale',
        definition:
          'Major scale (Tangga Nada Mayor / Ionian) adalah tangga nada 7-nada diatonik paling fundamental yang menjadi acuan utama penamaan interval dan chord.',
        detailedExplanation: [
          'Polanya tersusun atas urutan Whole (W) dan Half (H) step yang spesifik: W - W - H - W - W - W - H. Pada nada dasar C (C Major), semua nadanya natural tanpa sharp/flat: C - D - E - F - G - A - B.',
          'Karakter suaranya cerah, seimbang, dan terasa penuh resolusi ketika kembali ke nada root.',
        ],
        formula: 'W - W - H - W - W - W - H (Interval: 1 - 2 - 3 - 4 - 5 - 6 - 7)',
        musicalExample: {
          description: 'Tangga nada C Major penuh satu oktaf.',
          notesLabel: 'C · D · E · F · G · A · B · C',
          sampleMidis: [60, 62, 64, 65, 67, 69, 71, 72],
        },
        visualType: 'scale',
        visualCaption: 'Pola jarak W-W-H-W-W-W-H yang membentuk Major Scale di kunci apa pun.',
        guitarApplication:
          'Mainkan C Major di satu senar (senar 5 mulai fret 3: 3-5-7-8-10-12-14-15) lalu pindahkan ke pola kotak posisi ke-5.',
        conclusion:
          'Major scale adalah kamus utama teori musik: hampir semua rumus lain dijelaskan sebagai modifikasi dari Major scale.',
        miniQuiz: {
          question: 'Apa rumus langkah Whole (W) dan Half (H) untuk Major Scale?',
          options: ['W - H - W - W - H - W - W', 'W - W - H - W - W - W - H', 'W - W - W - H - W - W - H'],
          correctIndex: 1,
          explanation: 'Major Scale selalu mengikuti pola W - W - H - W - W - W - H.',
        },
      },
      {
        id: 't-m3-2',
        title: 'Natural Minor Scale',
        definition:
          'Natural Minor scale (Aeolian) adalah tangga nada 7-nada yang memiliki nada ke-3, ke-6, dan ke-7 diturunkan setengah nada dibanding Major scale.',
        detailedExplanation: [
          'Setiap Major scale memiliki pasangan "Relative Minor" yang menggunakan persis kumpulan nada yang sama tetapi dimulai dari nada ke-6. Contohnya, C Major dan A Minor sama-sama memakai nada natural A-B-C-D-E-F-G.',
          'Penurunan nada ke-3 (b3), ke-6 (b6), dan ke-7 (b7) menciptakan suasana sedih, serius, dan melankolis.',
        ],
        formula: 'W - H - W - W - H - W - W (Interval: 1 - 2 - b3 - 4 - 5 - b6 - b7)',
        musicalExample: {
          description: 'Tangga nada A Natural Minor dari A3 hingga A4.',
          notesLabel: 'A · B · C · D · E · F · G · A',
          sampleMidis: [57, 59, 60, 62, 64, 65, 67, 69],
        },
        visualType: 'scale',
        visualCaption: 'Struktur Natural Minor dengan nada b3, b6, dan b7.',
        guitarApplication:
          'Posisi A Natural Minor sangat nyaman dimainkan mulai senar 6 fret 5 (pola 5-7-8 pada senar 6 dan 5).',
        conclusion:
          'Natural Minor merupakan sumber utama melodi pop balada, rock, dan musik bernuansa emosional.',
        miniQuiz: {
          question: 'Relative Minor dari tangga nada G Major (G-A-B-C-D-E-F#) adalah...',
          options: ['D Minor', 'E Minor', 'A Minor'],
          correctIndex: 1,
          explanation: 'Nada ke-6 dari G Major adalah E, sehingga E Natural Minor berbagi seluruh nada yang sama dengan G Major.',
        },
      },
      {
        id: 't-m3-3',
        title: 'Harmonic Minor',
        definition:
          'Harmonic Minor adalah variasi Natural Minor di mana nada ke-7 dinaikkan setengah nada menjadi Major 7th (leading tone).',
        detailedExplanation: [
          'Dalam Natural Minor, chord V berbentuk minor (misal Em pada kunci A minor) sehingga tarikan pulang ke Am kurang kuat. Dengan menaikkan nada ke-7 (G menjadi G#), chord V berubah menjadi E Major / E7 yang mendorong resolusi kuat ke Am.',
          'Jarak 3 semitone antara b6 (F) dan 7 (G#) menciptakan warna suara eksotis dan dramatis khas klasik, flamenco, dan neo-classical rock.',
        ],
        formula: '1 - 2 - b3 - 4 - 5 - b6 - 7 (A - B - C - D - E - F - G#)',
        musicalExample: {
          description: 'A Harmonic Minor dengan loncatan khas F ke G# menuju A.',
          notesLabel: 'A · B · C · D · E · F · G# · A',
          sampleMidis: [57, 59, 60, 62, 64, 65, 68, 69],
        },
        visualType: 'scale',
        visualCaption: 'Kenaikan nada ke-7 menciptakan interval 1.5 tone antara b6 dan 7.',
        guitarApplication:
          'Sangat efektif dimainkan di atas chord V7 (misal E7) saat menuju Am dalam progresi minor.',
        conclusion:
          'Harmonic Minor memadukan kekuatan harmoni klasik dengan warna melodi dramatis.',
        miniQuiz: {
          question: 'Nada apakah yang membedakan A Harmonic Minor dari A Natural Minor?',
          options: ['Nada C dinaikkan menjadi C#', 'Nada G dinaikkan menjadi G#', 'Nada F diturunkan menjadi E'],
          correctIndex: 1,
          explanation: 'Harmonic Minor menaikkan nada ke-7 sebesar 1 semitone (G menjadi G# pada A Harmonic Minor).',
        },
      },
      {
        id: 't-m3-4',
        title: 'Melodic Minor',
        definition:
          'Melodic Minor menaikkan nada ke-6 dan ke-7 sebesar setengah nada dibanding Natural Minor, sehingga menghilangkan loncatan tajam pada Harmonic Minor.',
        detailedExplanation: [
          'Dalam tradisi musik klasik, Melodic Minor naik menggunakan pola (1 - 2 - b3 - 4 - 5 - 6 - 7) dan saat turun kembali menjadi Natural Minor. Namun dalam musik jazz modern, pola naik tersebut dipakai bolak-balik (sering disebut Jazz Minor Scale).',
          'Anda bisa membayangkannya sebagai Major Scale dengan nada ke-3 diturunkan setengah nada (b3).',
        ],
        formula: '1 - 2 - b3 - 4 - 5 - 6 - 7 (A - B - C - D - E - F# - G#)',
        musicalExample: {
          description: 'A Melodic Minor (Jazz Minor) yang halus namun canggih.',
          notesLabel: 'A · B · C · D · E · F# · G# · A',
          sampleMidis: [57, 59, 60, 62, 64, 66, 68, 69],
        },
        visualType: 'scale',
        visualCaption: 'Perbandingan Melodic Minor dengan Major Scale: hanya berbeda pada b3.',
        guitarApplication:
          'Banyak digunakan gitaris jazz dan fusion untuk berimprovisasi pada chord minor-major7 atau altered dominant.',
        conclusion:
          'Melodic Minor menjembatani melodi minor yang lembut dengan tarikan harmoni mayor.',
        miniQuiz: {
          question: 'Dibandingkan dengan Major Scale, perbedaan tunggal Jazz Melodic Minor terletak pada nada...',
          options: ['Nada ke-3 (menjadi b3)', 'Nada ke-5 (menjadi b5)', 'Nada ke-7 (menjadi b7)'],
          correctIndex: 0,
          explanation: 'Jazz Melodic Minor memiliki formula 1 - 2 - b3 - 4 - 5 - 6 - 7, persis Major scale kecuali b3.',
        },
      },
      {
        id: 't-m3-5',
        title: 'Pentatonic Scale',
        definition:
          'Pentatonic scale adalah tangga nada yang hanya terdiri dari 5 nada per oktaf ("penta" = lima), tersedia dalam versi Major Pentatonic dan Minor Pentatonic.',
        detailedExplanation: [
          'Major Pentatonic (1 - 2 - 3 - 5 - 6) menghilangkan nada ke-4 dan ke-7 dari Major scale. Minor Pentatonic (1 - b3 - 4 - 5 - b7) menghilangkan nada ke-2 dan ke-6 dari Natural Minor.',
          'Karena tidak mengandung interval semitone dan tritone yang mudah bentrok dengan chord, hampir setiap nada dalam pentatonic terdengar aman, merdu, dan ramah untuk improvisasi.',
        ],
        formula: 'Major Pentatonic: 1 - 2 - 3 - 5 - 6 | Minor Pentatonic: 1 - b3 - 4 - 5 - b7',
        musicalExample: {
          description: 'A Minor Pentatonic: 5 nada ikonik gitar rock, pop, dan blues.',
          notesLabel: 'A · C · D · E · G · A',
          sampleMidis: [57, 60, 62, 64, 67, 69],
        },
        visualType: 'scale',
        visualCaption: 'Lima bentuk kotak (5 Box Shapes) pentatonic yang mencakup seluruh leher gitar.',
        guitarApplication:
          'Posisi 1 A Minor Pentatonic di fret 5–8 (2 nada per senar) adalah pola solo gitar paling populer di dunia.',
        conclusion:
          'Pentatonic adalah pintu masuk terbaik untuk mulai membuat melodi dan solo gitar sendiri.',
        miniQuiz: {
          question: 'Berapa jumlah nada unik dalam satu oktaf Pentatonic Scale?',
          options: ['5 nada', '6 nada', '7 nada'],
          correctIndex: 0,
          explanation: 'Kata "Penta" berarti lima—tangga nada pentatonik terdiri dari 5 nada per oktaf.',
        },
      },
      {
        id: 't-m3-6',
        title: 'Blues Scale',
        definition:
          'Blues scale adalah Minor Pentatonic yang ditambahkan satu nada kromatik tambahan yaitu diminished 5th / augmented 4th (b5), yang dikenal sebagai "Blue Note".',
        detailedExplanation: [
          'Penambahan nada b5 di antara nada ke-4 dan ke-5 menciptakan gesekan kromatik 3 nada berturut-turut (4 - b5 - 5) yang memberi karakter soulful, gritty, dan ekspresif.',
          'Blue note biasanya digunakan sebagai nada lewat (passing tone), di-bend, atau di-slide menuju nada ke-4 atau ke-5, bukan ditahan terlalu lama.',
        ],
        formula: '1 - b3 - 4 - b5 (Blue Note) - 5 - b7 (6 Nada)',
        musicalExample: {
          description: 'A Blues Scale dengan sentuhan nada Eb (b5) di antara D dan E.',
          notesLabel: 'A · C · D · Eb · E · G · A',
          sampleMidis: [57, 60, 62, 63, 64, 67, 69],
        },
        visualType: 'scale',
        visualCaption: 'Posisi Blue Note (b5) terselip tepat di antara nada 4 dan 5.',
        guitarApplication:
          'Tambahkan fret 6 pada senar G dan fret 6 pada senar A ke dalam kotak A Minor Pentatonic fret 5–8.',
        conclusion:
          'Satu nada tambahan (b5) mampu mengubah frasa pentatonik biasa menjadi lick blues penuh karakter.',
        miniQuiz: {
          question: 'Dalam A Blues Scale (A - C - D - Eb - E - G), manakah yang disebut Blue Note?',
          options: ['C', 'Eb (b5)', 'G'],
          correctIndex: 1,
          explanation: 'Nada b5 (Eb pada kunci A) adalah Blue Note khas yang membedakan Blues Scale dari Minor Pentatonic.',
        },
      },
      {
        id: 't-m3-7',
        title: 'Modal Scales (Modes)',
        definition:
          'Modal scales adalah tujuh tangga nada yang lahir dengan memulai sebuah Major Scale dari setiap derajat nadanya (1 sampai 7) sebagai pusat nada baru.',
        detailedExplanation: [
          'Ketujuh modes dari C Major adalah: 1. Ionian (C-C, Major), 2. Dorian (D-D, minor hangat dengan #6), 3. Phrygian (E-E, eksotis Spanyol dengan b2), 4. Lydian (F-F, dreamy dengan #4), 5. Mixolydian (G-G, blues/rock dengan b7), 6. Aeolian (A-A, Natural Minor), dan 7. Locrian (B-B, gelap dengan b2 & b5).',
          'Kunci mendengar karakter mode bukanlah menghafal posisi jari yang sama, melainkan merasakan interval uniknya terhadap nada dasar (drone/chord pengiring) yang baru.',
        ],
        formula: 'Ionian · Dorian (b3, b7) · Phrygian (b2, b3, b6, b7) · Lydian (#4) · Mixolydian (b7) · Aeolian · Locrian (b2, b5)',
        musicalExample: {
          description: 'D Dorian Scale (D - E - F - G - A - B - C - D) dengan karakter minor namun terasa cerah berkat nada B natural (6).',
          notesLabel: 'D Dorian: D · E · F · G · A · B · C · D',
          sampleMidis: [62, 64, 65, 67, 69, 71, 72, 74],
        },
        visualType: 'scale',
        visualCaption: 'Ketujuh modes utama beserta nada pembeda (characteristic note) masing-masing.',
        guitarApplication:
          'Mainkan G Mixolydian di atas chord G7 atau D Dorian di atas vamp Dm7 - G7 untuk merasakan nuansa modal secara langsung.',
        conclusion:
          'Modes membuka palet warna emosi baru bagi komposisi dan improvisasi gitar di luar Major/Minor biasa.',
        miniQuiz: {
          question: 'Mode manakah yang merupakan Major Scale dengan nada ke-4 dinaikkan setengah nada (#4) dan berkarakter dreamy?',
          options: ['Dorian', 'Lydian', 'Phrygian'],
          correctIndex: 1,
          explanation: 'Lydian (1 - 2 - 3 - #4 - 5 - 6 - 7) ditandai oleh interval #4 yang menghasilkan warna terang dan melayang.',
        },
      },
    ],
  },
]
