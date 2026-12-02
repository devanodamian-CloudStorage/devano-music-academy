import type { TheoryModule } from './theoryTypes'

export const THEORY_MODULES_4_TO_6: TheoryModule[] = [
  {
    id: 'theory-04',
    number: 'MODULE 04',
    title: 'CHORD THEORY',
    subtitle: 'Arsitektur Harmoni: Triads, Sevenths, Inversions, dan Extensions',
    level: 'Intermediate',
    description:
      'Memahami bagaimana nada-nada disusun secara vertikal membentuk triad, seventh chord, pembalikan akor (inversions), hingga warna chord ekstensi modern.',
    topics: [
      {
        id: 't-m4-1',
        title: 'Pengertian Chord',
        definition:
          'Chord (akor) adalah gabungan minimal tiga nada berbeda yang dibunyikan secara bersamaan (atau berurutan dalam arpeggio) berdasarkan interval tertentu untuk membentuk kesatuan harmoni.',
        detailedExplanation: [
          'Sebagian besar chord dalam musik Barat dibangun dengan menumpuk interval ke-3 (tertian harmony) di atas nada dasar yang disebut Root.',
          'Jika dua nada dibunyikan bersamaan (seperti C dan G), biasanya disebut Dyad atau Power Chord, sedangkan susunan tiga nada ke atas disebut Chord penuh.',
        ],
        formula: 'Chord Standar = Root + Interval Ke-3 + Interval Ke-5 (+ Ke-7 / Ekstensi)',
        musicalExample: {
          description: 'Chord C Major dibunyikan serempak dengan 3 nada penyusunnya: C - E - G.',
          notesLabel: 'C4 + E4 + G4',
          sampleMidis: [60, 64, 67],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Penumpukan nada vertikal (tertian stacking) dari Root ke nada ke-3 dan ke-5.',
        guitarApplication:
          'Pada gitar, walaupun Anda memetik 5 atau 6 senar (seperti bentuk G Major), nada-nada yang berbunyi sebenarnya hanyalah pengulangan dari 3 nada inti (G, B, dan D).',
        conclusion:
          'Memahami struktur chord membuat Anda mampu membangun bentuk chord sendiri di posisi mana pun di fretboard.',
        miniQuiz: {
          question: 'Secara tradisional, bagaimana cara utama menyusun nada menjadi chord standar dalam musik Barat?',
          options: [
            'Menumpuk interval ke-3 secara berurutan (tertian stacking)',
            'Memilih nada secara acak tanpa jarak interval',
            'Hanya menggabungkan satu nada yang sama di oktaf berbeda',
          ],
          correctIndex: 0,
          explanation: 'Chord dibangun dengan menumpuk interval ke-3 dari Root (1 - 3 - 5 - 7 - 9 - ...).',
        },
      },
      {
        id: 't-m4-2',
        title: 'Triads',
        definition:
          'Triad adalah chord tiga nada paling dasar yang terdiri dari Root (1), nada ke-3 (3rd), dan nada ke-5 (5th).',
        detailedExplanation: [
          'Ada empat kualitas triad utama yang ditentukan oleh kombinasi jarak Major 3rd (4 semitone) dan Minor 3rd (3 semitone): Major, Minor, Diminished, dan Augmented.',
          'Triad adalah fondasi dari hampir seluruh harmoni pop, rock, klasik, hingga jazz.',
        ],
        formula: 'Triad = 1 + 3rd (Mayor/Minor) + 5th (Perfect/Dim/Aug)',
        musicalExample: {
          description: 'Perbandingan C Major triad vs C Minor triad.',
          notesLabel: 'C-E-G vs C-Eb-G',
          sampleMidis: [60, 64, 67],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Empat kombinasi triad dari dua lapis interval 3rd.',
        guitarApplication:
          'Latih memainkan triad hanya pada 3 senar terbawah (senar G-B-e) untuk menghasilkan suara gitar rhythm yang rapi dan jernih di dalam band.',
        conclusion:
          'Jika Anda menguasai 4 jenis triad di senar 1-2-3 dan 2-3-4, seluruh fretboard gitar akan terasa jauh lebih sederhana.',
        miniQuiz: {
          question: 'Berapa jumlah nada unik yang membentuk sebuah Triad?',
          options: ['2 nada', '3 nada', '4 nada'],
          correctIndex: 1,
          explanation: 'Triad ("tri" = tiga) tersusun atas tepat 3 nada: Root, 3rd, dan 5th.',
        },
      },
      {
        id: 't-m4-3',
        title: 'Major Chord',
        definition:
          'Major chord adalah triad dengan susunan Root (1), Major 3rd (3), dan Perfect 5th (5).',
        detailedExplanation: [
          'Dari Root ke nada ke-3 berjarak 4 semitone (Major 3rd), dan dari nada ke-3 ke nada ke-5 berjarak 3 semitone (Minor 3rd), sehingga total dari Root ke ke-5 adalah 7 semitone (Perfect 5th).',
          'Kualitas bunyinya terang, stabil, optimistis, dan konsonan.',
        ],
        formula: '1 - 3 - 5 (0 - 4 - 7 Semitones)',
        musicalExample: {
          description: 'Akor G Major (G - B - D).',
          notesLabel: 'G3 + B3 + D4',
          sampleMidis: [55, 59, 62],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Struktur interval Major Triad: +4 semitone lalu +3 semitone.',
        guitarApplication:
          'Open chord C, D, E, G, A adalah wujud Major Chord paling awal yang dipelajari gitaris.',
        conclusion:
          'Major chord berfungsi sebagai pilar kestabilan utama dalam tangga nada mayor.',
        miniQuiz: {
          question: 'Nada-nada penyusun chord D Major (1 - 3 - 5) adalah...',
          options: ['D - F - A', 'D - F# - A', 'D - G - A'],
          correctIndex: 1,
          explanation: 'Dari D naik 4 semitone adalah F# (Major 3rd), lalu naik 3 semitone adalah A (Perfect 5th).',
        },
      },
      {
        id: 't-m4-4',
        title: 'Minor Chord',
        definition:
          'Minor chord adalah triad dengan susunan Root (1), Minor 3rd (b3), dan Perfect 5th (5).',
        detailedExplanation: [
          'Dari Root ke b3 berjarak 3 semitone (Minor 3rd), dan dari b3 ke 5 berjarak 4 semitone (Major 3rd).',
          'Penurunan nada ke-3 sebesar 1 semitone dari Major chord menghasilkan nuansa emosional, mendalam, sendu, atau serius.',
        ],
        formula: '1 - b3 - 5 (0 - 3 - 7 Semitones)',
        musicalExample: {
          description: 'Akor A Minor (A - C - E).',
          notesLabel: 'A3 + C4 + E4',
          sampleMidis: [57, 60, 64],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Struktur interval Minor Triad: +3 semitone lalu +4 semitone.',
        guitarApplication:
          'Pada shape Am, E menjadi Am->Em, cukup menurunkan jari yang memegang Major 3rd sebanyak 1 fret ke arah nut.',
        conclusion:
          'Hanya dengan mengubah satu nada (3 menjadi b3), karakter suasana sebuah lagu berubah total.',
        miniQuiz: {
          question: 'Nada apakah yang menyusun chord E Minor?',
          options: ['E - G# - B', 'E - G - B', 'E - F# - B'],
          correctIndex: 1,
          explanation: 'E Minor memakai formula 1 - b3 - 5, yaitu E (1), G (b3), dan B (5).',
        },
      },
      {
        id: 't-m4-5',
        title: 'Diminished Chord',
        definition:
          'Diminished chord adalah triad yang memiliki susunan Root (1), Minor 3rd (b3), dan Diminished 5th (b5).',
        detailedExplanation: [
          'Kedua lapis intervalnya sama-sama Minor 3rd (+3 semitone lalu +3 semitone). Jarak antara Root dan b5 adalah 6 semitone (Tritone), membuat chord ini terdengar sangat tegang, gelap, dan meminta resolusi.',
          'Secara alami muncul pada derajat ke-7 tangga nada mayor (misalnya Bdim di kunci C Major).',
        ],
        formula: '1 - b3 - b5 (0 - 3 - 6 Semitones)',
        musicalExample: {
          description: 'Akor B Diminished (B - D - F).',
          notesLabel: 'B3 + D4 + F4',
          sampleMidis: [59, 62, 65],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Penumpukan simetris dua interval Minor 3rd menghasilkan suara tegang.',
        guitarApplication:
          'Sering digunakan sebagai passing chord naik setengah nada (misal C -> C#dim -> Dm) untuk memperindah perpindahan bass.',
        conclusion:
          'Diminished chord adalah bumbu ketegangan dramatis yang menghubungkan chord-chord stabil.',
        miniQuiz: {
          question: 'Apa formula interval dari Diminished Triad?',
          options: ['1 - 3 - #5', '1 - b3 - b5', '1 - b3 - 5'],
          correctIndex: 1,
          explanation: 'Diminished triad menurunkan nada ke-3 dan ke-5: 1 - b3 - b5.',
        },
      },
      {
        id: 't-m4-6',
        title: 'Augmented Chord',
        definition:
          'Augmented chord adalah triad yang tersusun atas Root (1), Major 3rd (3), dan Augmented 5th (#5).',
        detailedExplanation: [
          'Kedua lapis intervalnya terdiri dari Major 3rd (+4 semitone lalu +4 semitone). Karakter suaranya misterius, mengambang, dan tidak stabil seolah menantikan kejelasan.',
          'Karena jarak setiap nadanya simetris (4-4-4 semitone), membalik posisi nada Caug menghasilkan kumpulan nada yang sama dengan Eaug dan G#aug.',
        ],
        formula: '1 - 3 - #5 (0 - 4 - 8 Semitones)',
        musicalExample: {
          description: 'Akor C Augmented (C - E - G#).',
          notesLabel: 'C4 + E4 + G#4',
          sampleMidis: [60, 64, 68],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Dua interval Major 3rd berturut-turut menciptakan simetri akustik yang khas.',
        guitarApplication:
          'Coba mainkan gerakan naik pada chord C: C (G) -> Caug (G#) -> Am (A) / C6 (A) sebagai line cliché klasik.',
        conclusion:
          'Augmented chord sangat efektif untuk membangun ketegangan naik menuju chord tujuan.',
        miniQuiz: {
          question: 'Nada-nada penyusun chord C Augmented (Caug) adalah...',
          options: ['C - E - G', 'C - Eb - Gb', 'C - E - G#'],
          correctIndex: 2,
          explanation: 'Augmented chord menaikkan nada ke-5 sebesar 1 semitone (1 - 3 - #5): C - E - G#.',
        },
      },
      {
        id: 't-m4-7',
        title: 'Seventh Chords',
        definition:
          'Seventh chord memperluas triad dengan menambahkan satu lapisan interval ke-3 lagi di atas nada ke-5, yaitu nada ke-7 (7th).',
        detailedExplanation: [
          'Penambahan nada ke-7 menghasilkan empat keluarga utama: Major 7th (1-3-5-7: dreamy), Dominant 7th (1-3-5-b7: bluesy & tegang), Minor 7th (1-b3-5-b7: lembut & soulful), dan Half-Diminished / m7b5 (1-b3-b5-b7).',
          'Seventh chords memberi warna harmoni yang jauh lebih kaya dibanding triad biasa.',
        ],
        formula: 'Maj7: 1-3-5-7 | Dom7: 1-3-5-b7 | Min7: 1-b3-5-b7 | m7b5: 1-b3-b5-b7',
        musicalExample: {
          description: 'Akor Cmaj7 (C - E - G - B) dengan resonansi empat nada.',
          notesLabel: 'C4 + E4 + G4 + B4',
          sampleMidis: [60, 64, 67, 71],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Empat lapis nada yang membedakan warna Maj7, Dom7, dan Min7.',
        guitarApplication:
          'Gitaris sering memainkan "Shell Voicing" (hanya nada 1, 3, dan 7) di senar tengah agar chord tetap terdengar canggih tanpa bertabrakan dengan bass.',
        conclusion:
          'Seventh chords adalah bahasa standar harmoni jazz, R&B, soul, bossa nova, dan pop modern.',
        miniQuiz: {
          question: 'Perbedaan antara Cmaj7 dan C7 (Dominant 7th) terletak pada...',
          options: [
            'Cmaj7 memakai B (7), sedangkan C7 memakai Bb (b7)',
            'Cmaj7 memakai Eb (b3), sedangkan C7 memakai E (3)',
            'C7 hanya memiliki 3 nada',
          ],
          correctIndex: 0,
          explanation: 'Major 7th memakai nada ke-7 mayor (B), sedangkan Dominant 7th memakai minor 7th (Bb).',
        },
      },
      {
        id: 't-m4-8',
        title: 'Chord Inversions',
        definition:
          'Chord inversion (pembalikan chord) terjadi ketika nada selain Root ditempatkan sebagai nada bas terendah dari sebuah chord.',
        detailedExplanation: [
          'Jika Root berada di bas (misal C-E-G), itu disebut Root Position. Jika nada ke-3 berada di bas (E-G-C), disebut 1st Inversion (ditulis C/E). Jika nada ke-5 di bas (G-C-E), disebut 2nd Inversion (ditulis C/G).',
          'Inversion digunakan untuk menciptakan pergerakan garis bas yang mulus dan melodis (smooth bassline) antar chord.',
        ],
        formula: 'Root Position: Bass = 1 | 1st Inversion (X/3rd): Bass = 3 | 2nd Inversion (X/5th): Bass = 5',
        musicalExample: {
          description: 'C/E (1st Inversion): E3 sebagai bass dengan G3 dan C4 di atasnya.',
          notesLabel: 'E3 (Bass) + G3 + C4',
          sampleMidis: [52, 55, 60],
          playAsChord: true,
        },
        visualType: 'harmony',
        visualCaption: 'Susunan nada yang sama diputar posisinya sehingga nada bas berubah.',
        guitarApplication:
          'Dalam progresi C - G/B - Am, G/B (1st inversion dari G) membuat nada bass turun berurutan secara halus: C -> B -> A.',
        conclusion:
          'Slash chord / inversion memperhalus transisi harmoni tanpa mengubah identitas dasar chord-nya.',
        miniQuiz: {
          question: 'Pada penulisan slash chord "G/B", nada apakah yang dimainkan sebagai bass terendah?',
          options: ['G', 'B', 'D'],
          correctIndex: 1,
          explanation: 'Huruf di sebelah kanan garis miring (B) menunjukkan nada bass terendah, membentuk 1st inversion dari G Major.',
        },
      },
      {
        id: 't-m4-9',
        title: 'Chord Extensions',
        definition:
          'Chord extensions (9th, 11th, 13th) adalah penambahan nada di atas satu oktaf (compound intervals) untuk memberi warna harmonik yang kompleks dan modern.',
        detailedExplanation: [
          'Jika kita terus menumpuk interval ke-3 melewati nada ke-7, nada ke-2 menjadi ke-9 (9th), nada ke-4 menjadi ke-11 (11th), dan nada ke-6 menjadi ke-13 (13th).',
          'Perhatikan perbedaan penamaan penting: "Cadd9" hanya menambahkan nada ke-9 ke triad C (C-E-G-D), sedangkan "C9" wajib menyertakan nada b7 (C-E-G-Bb-D).',
        ],
        formula: '9th = 2nd (+1 oktaf) | 11th = 4th (+1 oktaf) | 13th = 6th (+1 oktaf)',
        musicalExample: {
          description: 'Cadd9 (C - E - G - D5) yang berkilau dan sering dipakai di gitar akustik.',
          notesLabel: 'C4 + E4 + G4 + D5',
          sampleMidis: [60, 64, 67, 74],
          playAsChord: true,
        },
        visualType: 'chord-triad',
        visualCaption: 'Penumpukan nada melewati oktaf ke-1 membentuk warna 9th, 11th, dan 13th.',
        guitarApplication:
          'Bentuk Cadd9 (x-3-2-0-3-3) adalah salah satu voicing terindah dan termudah di gitar akustik untuk menggantikan C biasa saat dipadukan dengan G.',
        conclusion:
          'Extensions menambahkan dimensi warna sinematik tanpa mengubah fungsi dasar chord tersebut.',
        miniQuiz: {
          question: 'Nada ke-9 dalam sebuah chord sebenarnya setara dengan derajat nada ke berapa di oktaf berikutnya?',
          options: ['Nada ke-2', 'Nada ke-4', 'Nada ke-6'],
          correctIndex: 0,
          explanation: '7 + 2 = 9, sehingga nada ke-9 adalah nada ke-2 yang diangkat satu oktaf lebih tinggi.',
        },
      },
    ],
  },
  {
    id: 'theory-05',
    number: 'MODULE 05',
    title: 'HARMONY',
    subtitle: 'Diatonic Chords, Circle of Fifths, dan Pergerakan Harmoni',
    level: 'Intermediate',
    description:
      'Menghubungkan tangga nada dengan chord: memahami mengapa chord tertentu terdengar cocok bersama dan bagaimana merancang progresi lagu yang logis.',
    topics: [
      {
        id: 't-m5-1',
        title: 'Diatonic Chords',
        definition:
          'Diatonic chords adalah keluarga tujuh chord yang dibentuk secara alami hanya dengan menggunakan nada-nada di dalam satu tangga nada tertentu.',
        detailedExplanation: [
          'Jika kita membangun triad di atas setiap nada tangga nada Major (1 sampai 7) menggunakan angka Romawi, hasilnya selalu mengikuti pola tetap: I (Major), ii (minor), iii (minor), IV (Major), V (Major), vi (minor), dan vii° (diminished).',
          'Dalam kunci C Major, keluarga chord diatoniknya adalah: C - Dm - Em - F - G - Am - Bdim.',
        ],
        formula: 'Major Key: I - ii - iii - IV - V - vi - vii° | Minor Key: i - ii° - III - iv - v - VI - VII',
        musicalExample: {
          description: 'Tiga chord diatonik utama (I - IV - V) pada kunci C Mayor: C, F, G.',
          notesLabel: 'C (I) · F (IV) · G (V)',
          sampleMidis: [60, 65, 67],
        },
        visualType: 'diatonic',
        visualCaption: 'Tujuh chord diatonik C Mayor beserta pola angka Romawi universal.',
        guitarApplication:
          'Dengan pola I - ii - iii - IV - V - vi - vii°, Anda langsung tahu chord apa saja yang cocok dimainkan di kunci G: G - Am - Bm - C - D - Em - F#dim.',
        conclusion:
          'Diatonic chords menjawab pertanyaan paling umum pemula: "Mengapa chord C, F, G, dan Am selalu terdengar cocok bersama?"',
        miniQuiz: {
          question: 'Dalam tangga nada G Major (G-A-B-C-D-E-F#), chord derajat ke-6 (vi) adalah...',
          options: ['E Major', 'E Minor', 'D Minor'],
          correctIndex: 1,
          explanation: 'Derajat ke-6 dalam Major Key selalu berbentuk Minor (vi). Nada ke-6 dari G adalah E, maka menjadi Em.',
        },
      },
      {
        id: 't-m5-2',
        title: 'Chord Progression',
        definition:
          'Chord progression adalah rangkaian chord yang bergerak dari satu fungsi harmoni ke fungsi lainnya untuk membentuk struktur alur sebuah bagian lagu.',
        detailedExplanation: [
          'Dengan memakai sistem angka Romawi (Nashville Number System), pola progresi yang sama dapat langsung dipindahkan (transpose) ke kunci apa pun.',
          'Progresi legendaris seperti I - V - vi - IV menciptakan siklus seimbang antara kestabilan (I), ketegangan (V), emosi minor (vi), dan dorongan gerak (IV).',
        ],
        formula: 'Pop: I - V - vi - IV | 12-Bar Blues: I - IV - I - V - IV - I | Jazz: ii - V - I',
        musicalExample: {
          description: 'Nada dasar bass progresi I - V - vi - IV di kunci C (C - G - A - F).',
          notesLabel: 'C -> G -> A -> F',
          sampleMidis: [48, 43, 45, 41],
        },
        visualType: 'diatonic',
        visualCaption: 'Pola alur progresi populer yang dapat dipindahkan ke seluruh 12 kunci.',
        guitarApplication:
          'Mainkan I - V - vi - IV dalam kunci C (C-G-Am-F) lalu pindahkan ke kunci G (G-D-Em-C) untuk melatih telinga mengenali pola angka Romawi.',
        conclusion:
          'Menghafal progresi berdasarkan angka Romawi membuat Anda bisa mengiringi lagu di kunci apa saja.',
        miniQuiz: {
          question: 'Jika progresi I - V - vi - IV dimainkan pada kunci D Major, urutan chord-nya adalah...',
          options: ['D - A - Bm - G', 'D - G - Am - C', 'D - A - B - G'],
          correctIndex: 0,
          explanation: 'Pada D Major: I=D, V=A, vi=Bm, IV=G.',
        },
      },
      {
        id: 't-m5-3',
        title: 'Circle of Fifths',
        definition:
          'Circle of Fifths (Lingkaran Kwint) adalah diagram visual melingkar yang menyusun ke-12 kunci musik berdasarkan jarak Perfect 5th searah jarum jam dan Perfect 4th berlawanan arah.',
        detailedExplanation: [
          'Di puncak jam 12 berdiri C Major (0 sharp/flat). Bergerak searah jarum jam naik satu Perfect 5th menambah 1 tanda sharp (#): G (1#), D (2#), A (3#), E (4#), B (5#). Bergerak berlawanan jarum jam menambah 1 tanda flat (b): F (1b), Bb (2b), Eb (3b).',
          'Kunci-kunci yang bertetangga di dalam lingkaran berbagi hampir semua nada yang sama, sehingga chord I, IV, dan V suatu kunci selalu berdiri bersebelahan persis di lingkaran!',
        ],
        formula: 'Searah Jarum Jam: +Perfect 5th (+1#) | Berlawanan Jarum Jam: +Perfect 4th (+1b)',
        musicalExample: {
          description: 'Gerakan root searah Circle of Fifths: C -> G -> D -> A -> E.',
          notesLabel: 'C · G · D · A · E',
          sampleMidis: [48, 55, 50, 57, 52],
        },
        visualType: 'circle-fifths',
        visualCaption: 'Circle of Fifths: peta induk tanda mula, relative minor, dan kedekatan antar kunci.',
        guitarApplication:
          'Pada gitar, bergerak berlawanan arah Circle of Fifths (misal E -> A -> D -> G -> C) mengikuti gerakan bass senar 6 ke 5, 5 ke 4, yang sangat alami bagi jari.',
        conclusion:
          'Circle of Fifths adalah kompas terlengkap untuk memahami key signature, transposisi, dan hubungan antar chord.',
        miniQuiz: {
          question: 'Bergerak satu langkah searah jarum jam dari D Major pada Circle of Fifths akan menuju kunci...',
          options: ['G Major', 'A Major', 'E Major'],
          correctIndex: 1,
          explanation: 'Naik satu Perfect 5th dari D adalah A (A Major, yang memiliki 3 sharp).',
        },
      },
      {
        id: 't-m5-4',
        title: 'Key Signature',
        definition:
          'Key signature (tanda mula) adalah kumpulan tanda sharp (#) atau flat (b) yang diletakkan di awal garis paranada untuk menentukan kunci dan nada mana yang otomatis dinaikkan atau diturunkan sepanjang lagu.',
        detailedExplanation: [
          'Urutan penambahan sharp selalu mengikuti pola: F# - C# - G# - D# - A# - E# - B#. Sedangkan urutan flat kebalikannya: Bb - Eb - Ab - Db - Gb - Cb - Fb.',
          'Dengan membaca jumlah sharp atau flat di awal partitur, musisi langsung mengetahui tangga nada apa yang sedang digunakan tanpa perlu menulis ulang tanda aksidental di setiap birama.',
        ],
        formula: 'Urutan Sharp (#): F-C-G-D-A-E-B | Urutan Flat (b): B-E-A-D-G-C-F',
        musicalExample: {
          description: 'Tangga nada G Major yang hanya menggunakan 1 tanda sharp yaitu F#.',
          notesLabel: 'G · A · B · C · D · E · F# · G',
          sampleMidis: [55, 57, 59, 60, 62, 64, 66, 67],
        },
        visualType: 'notation',
        visualCaption: 'Penempatan tanda mula pada paranada untuk menentukan kunci dasar sebuah karya.',
        guitarApplication:
          'Mengetahui Key Signature membantu Anda langsung menentukan posisi scale mana yang aman dipakai untuk solo di sebuah lagu.',
        conclusion:
          'Key signature adalah ringkasan aturan nada yang berlaku dalam satu komposisi.',
        miniQuiz: {
          question: 'Jika sebuah lagu memiliki Key Signature 1 sharp (#), nada apakah yang diberi tanda sharp?',
          options: ['C#', 'F#', 'G#'],
          correctIndex: 1,
          explanation: 'Nada sharp pertama dalam urutan tanda mula selalu F#, menandakan kunci G Major atau E Minor.',
        },
      },
      {
        id: 't-m5-5',
        title: 'Tonality',
        definition:
          'Tonality (tonalitas) adalah sistem organisasi nada dan chord di mana seluruh karya musik mengacu dan tertarik pulang menuju satu pusat nada gravitasi yang disebut Tonic.',
        detailedExplanation: [
          'Ketika sebuah lagu berpusat di C Major, nada C dan chord C terasa sebagai "rumah". Semua ketegangan harmonis lain terasa belum selesai hingga kembali menyentuh Tonic.',
          'Tonalitas memberikan rasa arah, permulaan, ketegangan di tengah, dan kepuasan penutup (kadens) di akhir lagu.',
        ],
        formula: 'Tonic Center (Pusat Gravitasi) <- Dominant Tension (V / vii°) <- Pre-Dominant (ii / IV)',
        musicalExample: {
          description: 'Gerakan kadens dari G7 menuju titik pulang Tonic C.',
          notesLabel: 'V (G) -> I (C)',
          sampleMidis: [55, 48],
        },
        visualType: 'harmony',
        visualCaption: 'Pusat gravitasi tonalitas yang menarik seluruh ketegangan harmoni kembali ke Tonic.',
        guitarApplication:
          'Saat melakukan improvisasi solo gitar, mengakhiri frasa pada nada Tonic dari kunci lagu akan selalu terdengar mantap dan tuntas.',
        conclusion:
          'Tonality adalah daya tarik gravitasi tak terlihat yang membuat musik terasa terarah dan emosional.',
        miniQuiz: {
          question: 'Apa istilah untuk nada atau chord yang menjadi pusat "rumah" dalam suatu tonalitas?',
          options: ['Dominant', 'Tonic', 'Mediant'],
          correctIndex: 1,
          explanation: 'Tonic (I) adalah pusat nada paling stabil yang menjadi titik awal dan pulang dalam tonalitas.',
        },
      },
      {
        id: 't-m5-6',
        title: 'Modulation',
        definition:
          'Modulation (modulasi) adalah perpindahan pusat tonalitas (key center) dari satu kunci ke kunci baru di tengah-tengah berlangsungnya sebuah lagu.',
        detailedExplanation: [
          'Modulasi berbeda dengan sekadar meminjam satu chord sesaat; dalam modulasi, pusat gravitasi "rumah" benar-benar berpindah ke kunci baru.',
          'Teknik modulasi paling umum adalah Direct Modulation (naik langsung setengah/satu nada di chorus terakhir untuk dorongan energi klimaks) dan Pivot Chord Modulation (menggunakan satu chord yang dimiliki kedua kunci sebagai jembatan mulus).',
        ],
        formula: 'Kunci Lama (mis. C Major) -> [Pivot Chord / V7 Kunci Baru] -> Kunci Baru (mis. D Major)',
        musicalExample: {
          description: 'Pergeseran pusat nada naik 1 Whole Tone dari C4 ke D4 untuk efek klimaks.',
          notesLabel: 'Key of C -> Key of D',
          sampleMidis: [60, 64, 67, 62, 66, 69],
        },
        visualType: 'circle-fifths',
        visualCaption: 'Jalur perpindahan kunci terdekat melalui Circle of Fifths atau direct step-up.',
        guitarApplication:
          'Pada chorus penutup lagu, banyak gitaris menaikkan seluruh bentuk progresi 1 atau 2 fret (atau memakai chord V7 kunci baru sebagai jembatan, misal A7 sebelum pindah ke D Major).',
        conclusion:
          'Modulasi memberi kesegaran dramatis dan ledakan emosi baru ketika telinga pendengar mulai terbiasa dengan satu kunci.',
        miniQuiz: {
          question: 'Apa fungsi "Pivot Chord" dalam teknik modulasi?',
          options: [
            'Chord penghubung yang dimiliki baik oleh kunci lama maupun kunci baru',
            'Mematikan seluruh instrumen sebelum kunci berubah',
            'Memainkan tempo dua kali lebih cepat',
          ],
          correctIndex: 0,
          explanation: 'Pivot chord berfungsi di kedua kunci sekaligus sehingga perpindahan tonalitas terasa sangat halus.',
        },
      },
      {
        id: 't-m5-7',
        title: 'Harmonic Function',
        definition:
          'Harmonic function mengklasifikasikan setiap chord diatonik berdasarkan peran psikologisnya dalam progresi: Tonic (istirahat), Predominant (bergerak menjauh), dan Dominant (ketegangan menuju pulang).',
        detailedExplanation: [
          'Tiga fungsi utama tersebut adalah: Tonic Function (I, iii, vi — stabil/rumah), Predominant/Subdominant Function (ii, IV — membuka gerak menuju ketegangan), dan Dominant Function (V, vii° — memuat leading tone yang sangat menuntut resolusi ke Tonic).',
          'Memahami fungsi ini memudahkan reharmonisasi: chord C (I) misalnya dapat diganti sementara dengan Am (vi) atau Em (iii) karena ketiganya berbagi fungsi Tonic.',
        ],
        formula: 'Siklus Harmoni Klasik: Tonic (I/vi) -> Predominant (ii/IV) -> Dominant (V/vii°) -> Tonic (I)',
        musicalExample: {
          description: 'Alur lengkap Tonic (C) -> Predominant (F) -> Dominant (G) -> Tonic (C).',
          notesLabel: 'I (C) -> IV (F) -> V (G) -> I (C)',
          sampleMidis: [48, 53, 55, 48],
        },
        visualType: 'diatonic',
        visualCaption: 'Tiga kategori fungsi harmonis yang menggerakkan cerita sebuah progresi chord.',
        guitarApplication:
          'Saat menyusun iringan lagu sendiri, ubah progresi I-IV-V menjadi I-ii7-V7-I untuk merasakan warna yang lebih halus dengan fungsi yang tetap sama.',
        conclusion:
          'Harmonic function adalah tata bahasa di balik mengapa chord-chord saling menyambung secara logis.',
        miniQuiz: {
          question: 'Chord manakah yang memiliki fungsi Dominant (ketegangan terkuat menuju Tonic) dalam kunci C Major?',
          options: ['F Major (IV)', 'G Major / G7 (V)', 'A Minor (vi)'],
          correctIndex: 1,
          explanation: 'Chord V (G / G7) memegang fungsi Dominant utama karena mengandung leading tone (B) menuju C.',
        },
      },
    ],
  },
  {
    id: 'theory-06',
    number: 'MODULE 06',
    title: 'ADVANCED THEORY',
    subtitle: 'Aransemen, Improvisasi, Songwriting, dan Komposisi Musik',
    level: 'Advanced',
    description:
      'Mengaplikasikan seluruh pemahaman teori musik ke dalam penciptaan karya nyata: menyusun aransemen, berimprovisasi cerdas, menulis lagu, dan menganalisis harmoni.',
    topics: [
      {
        id: 't-m6-1',
        title: 'Musical Arrangement',
        definition:
          'Musical arrangement adalah seni menata ulang dan mendistribusikan elemen sebuah lagu—melodi, harmoni, ritme, register frekuensi, dan instrumen—agar tercipta keseimbangan dan dinamika yang kuat.',
        detailedExplanation: [
          'Lagu yang sama bisa terdengar seperti balada akustik intim atau anthem rock megah tergantung bagaimana aransemennya disusun.',
          'Prinsip utama aransemen adalah "Space and Contrast": jangan penuhi semua rentang frekuensi sekaligus; biarkan vokal/melodi utama punya ruang bernapas, dan bangun energi bertahap dari Intro, Verse, Pre-Chorus, Chorus, hingga Bridge.',
        ],
        formula: 'Aransemen Efektif = Pemisahan Register (Low/Mid/High) + Dinamika Energi Bagian Lagu',
        musicalExample: {
          description: 'Pelapisan register dari bas rendah menuju harmoni tengah dan melodi atas.',
          notesLabel: 'Bass (E2) + Mid (B3-E4) + Lead (G#4)',
          sampleMidis: [40, 59, 64, 68],
          playAsChord: true,
        },
        visualType: 'arrangement',
        visualCaption: 'Arsitektur lapisan frekuensi dan kurva intensitas dari Intro hingga Outro.',
        guitarApplication:
          'Dalam duo atau band dengan dua gitaris, gitaris 1 bisa bermain open chord di register bawah sementara gitaris 2 memainkan triad voicing di fret 7–9 agar suara tidak bertumpuk.',
        conclusion:
          'Aransemen yang hebat bukan tentang memainkan nada sebanyak mungkin, melainkan meletakkan instrumen yang tepat di waktu yang tepat.',
        miniQuiz: {
          question: 'Apa tujuan utama memisahkan register nada antar dua instrumen pengiring dalam sebuah aransemen?',
          options: [
            'Agar frekuensi tidak bertumpuk (muddy) dan tiap instrumen terdengar jelas',
            'Agar tempo lagu menjadi lebih lambat',
            'Supaya kedua instrumen memainkan nada yang persis sama',
          ],
          correctIndex: 0,
          explanation: 'Pemisahan register (misal satu di oktaf rendah, satu di triad register atas) menjaga kejelasan dan ruang dalam mix.',
        },
      },
      {
        id: 't-m6-2',
        title: 'Improvisation',
        definition:
          'Improvisasi adalah proses menciptakan melodi atau variasi harmonis secara spontan dalam waktu nyata (real-time) dengan tetap selaras terhadap chord dan ritme yang berjalan.',
        detailedExplanation: [
          'Improvisasi yang musikal tidak sekadar mengacak nada di sebuah scale, melainkan menggabungkan tiga pilar: Target Notes (chord tones dari chord yang sedang berbunyi), Phrasing (kalimat musikal dengan jeda seperti bernapas), dan Motif Development.',
          'Strategi paling efektif bagi gitaris adalah menargetkan nada ke-3 atau ke-7 dari setiap chord saat pergantian bar, lalu menghubungkannya dengan scale.',
        ],
        formula: 'Improvisasi Matang = Scale Vocabulary + Chord Tone Targeting + Rhythmic Phrasing + Space',
        musicalExample: {
          description: 'Motif improvisasi sederhana yang mendarat pada nada ke-3 chord target.',
          notesLabel: 'A -> C -> D -> E (Target)',
          sampleMidis: [57, 60, 62, 64],
        },
        visualType: 'melody',
        visualCaption: 'Alur frasa improvisasi yang menyisipkan ruang jeda dan mendarat akurat di chord tone.',
        guitarApplication:
          'Latih call-and-response pada A Minor Pentatonic: mainkan kalimat 2 bar lalu berhenti 2 bar untuk mendengar dan merespons ide Anda sendiri.',
        conclusion:
          'Improvisasi adalah percakapan spontan dengan musik—beri jeda agar kalimat Anda bermakna.',
        miniQuiz: {
          question: 'Mengapa mendarat pada "Chord Tone" (1, 3, 5, atau 7) sangat efektif dalam improvisasi?',
          options: [
            'Karena nada tersebut langsung menyatu harmonis dengan chord yang sedang berbunyi',
            'Karena chord tone tidak memerlukan ritme',
            'Karena hanya chord tone yang boleh dimainkan cepat',
          ],
          correctIndex: 0,
          explanation: 'Nada ke-3 dan ke-7 secara khusus mendefinisikan kualitas chord sehingga membuat solo terdengar mengikuti progresi.',
        },
      },
      {
        id: 't-m6-3',
        title: 'Songwriting',
        definition:
          'Songwriting adalah seni merangkai melodi, progresi harmoni, struktur bentuk lagu (song form), dan lirik menjadi sebuah karya lagu yang utuh dan berkesan.',
        detailedExplanation: [
          'Struktur lagu modern yang paling umum adalah Verse - Pre-Chorus - Chorus - Verse - Chorus - Bridge - Chorus - Outro. Verse bertugas menceritakan kisah, Pre-Chorus membangun ketegangan, Chorus menjadi puncak emosional dengan hook utama, dan Bridge memberi perspektif harmoni atau melodi baru.',
          'Melodi vokal/utama pada Chorus idealnya memiliki kontras register atau ritme yang berbeda dari Verse agar pendengar langsung merasakan puncaknya.',
        ],
        formula: 'Song Form Populer: Intro -> Verse -> Pre-Chorus -> Chorus -> Verse -> Chorus -> Bridge -> Chorus -> Outro',
        musicalExample: {
          description: 'Hook melodi Chorus di register lebih tinggi dibanding Verse.',
          notesLabel: 'Verse (C4-E4) -> Chorus Hook (G4-A4-C5)',
          sampleMidis: [60, 64, 67, 69, 72],
        },
        visualType: 'arrangement',
        visualCaption: 'Dinamika bentuk lagu (Song Form) yang menjaga ketertarikan pendengar dari awal hingga akhir.',
        guitarApplication:
          'Coba tulis lagu 4-chord dengan mengganti pola petikan fingerstyle di Verse menjadi full open strumming di Chorus untuk menciptakan kontras instan.',
        conclusion:
          'Kontras antar bagian adalah rahasia lagu yang tetap menarik dari detik pertama hingga nada terakhir.',
        miniQuiz: {
          question: 'Bagian lagu manakah yang berfungsi memberikan kontras baru sebelum kembali ke Chorus terakhir?',
          options: ['Intro', 'Bridge', 'Outro'],
          correctIndex: 1,
          explanation: 'Bridge menghadirkan progresi chord, melodi, atau sudut pandang baru agar lagu tidak terasa repetitif.',
        },
      },
      {
        id: 't-m6-4',
        title: 'Melodic Development',
        definition:
          'Melodic development adalah teknik mengembangkan satu ide melodi pendek (motif) menjadi kalimat musikal yang panjang dan kohesif tanpa terasa acak.',
        detailedExplanation: [
          'Komposer besar tidak menciptakan puluhan ide berbeda dalam satu lagu; mereka mengolah satu motif kuat menggunakan teknik Sequence (mengulang motif di ketinggian nada berbeda), Repetition (pengulangan dengan variasi akhir), Inversion (membalik arah naik-turun interval), dan Rhythmic Augmentation/Diminution.',
        ],
        formula: 'Motif Awal -> Repetition / Transposed Sequence / Melodic Inversion / Rhythmic Variation',
        musicalExample: {
          description: 'Motif 3 nada (C-D-E) dikembangkan dengan Sequence naik (D-E-F dan E-F-G).',
          notesLabel: 'C-D-E | D-E-F | E-F-G',
          sampleMidis: [60, 62, 64, 62, 64, 65, 64, 65, 67],
        },
        visualType: 'melody',
        visualCaption: 'Pengembangan satu motif pendek melalui teknik Sequence naik secara bertahap.',
        guitarApplication:
          'Ambil 3 nada saja di fret 5–7 senar G, mainkan lalu ulangi motif ritmis yang persis sama di tingkat tangga nada berikutnya.',
        conclusion:
          'Melodic development membuat melodi terdengar cerdas, terhubung, dan mudah diingat pendengar.',
        miniQuiz: {
          question: 'Mengulang pola melodi yang sama tetapi dimulai dari tingkat nada lebih tinggi atau rendah disebut...',
          options: ['Sequence', 'Palm Muting', 'Key Signature'],
          correctIndex: 0,
          explanation: 'Melodic sequence mengulang bentuk motif yang sama pada posisi pitch yang bergeser.',
        },
      },
      {
        id: 't-m6-5',
        title: 'Harmonic Analysis',
        definition:
          'Harmonic analysis adalah proses membedah progresi sebuah karya musik menggunakan angka Romawi, identifikasi fungsi harmonis, secondary dominants, dan modulasi untuk memahami cara kerja lagu tersebut.',
        detailedExplanation: [
          'Dengan harmonic analysis, Anda tidak sekadar menghafal "lagu ini pakai C - E7 - Am - F", tetapi memahami bahwa "E7 adalah Secondary Dominant (V7/vi) yang menarik kuat menuju Am (vi)".',
          'Pendekatan analitis ini mempercepat proses menghafal lagu baru, mentransposisi lagu, dan meminjam teknik komposisi favorit Anda ke karya sendiri.',
        ],
        formula: 'Langkah Analisis: 1. Tentukan Kunci (Tonic) -> 2. Ubah Chord ke Angka Romawi -> 3. Tandai Chord Pinjaman / Secondary Dominant',
        musicalExample: {
          description: 'Bass progresi dengan Secondary Dominant: C (I) -> E (V/vi) -> Am (vi) -> F (IV).',
          notesLabel: 'C (I) -> E7 (V7/vi) -> Am (vi) -> F (IV)',
          sampleMidis: [48, 52, 57, 53],
        },
        visualType: 'diatonic',
        visualCaption: 'Pemetaan angka Romawi serta identifikasi chord non-diatonik seperti Secondary Dominant.',
        guitarApplication:
          'Ambil satu lagu favorit Anda, tuliskan progresi chord-nya ke dalam angka Romawi (I, IV, V, vi), lalu perhatikan pola yang paling sering muncul.',
        conclusion:
          'Harmonic analysis mengubah lagu yang Anda sukai menjadi guru teori musik terbaik bagi Anda.',
        miniQuiz: {
          question: 'Dalam kunci C Major, jika muncul chord E7 sebelum Am, apa peran E7 tersebut?',
          options: [
            'Tonic utama lagu',
            'Secondary Dominant (V7/vi) yang mengarah ke Am',
            'Chord ke-4 diatonik',
          ],
          correctIndex: 1,
          explanation: 'E7 bukan chord diatonik C Mayor (seharusnya Em), ia berfungsi sebagai Dominant ke-5 milik Am (V7/vi).',
        },
      },
      {
        id: 't-m6-6',
        title: 'Music Composition',
        definition:
          'Music composition adalah puncak integrasi seluruh pengetahuan teori musik—menciptakan karya musik orisinal dari konsep emosional, sketsa melodi dan harmoni, hingga bentuk karya yang selesai.',
        detailedExplanation: [
          'Proses komposisi dapat dimulai dari berbagai titik: sebuah riff gitar yang berkarakter, progresi chord yang menyentuh, pola ritme unik, atau melodi yang terlintas di pikiran.',
          'Dengan menggabungkan pemahaman scale, chord voicing, harmonic function, dinamika, dan aransemen, Anda dapat mengarahkan ide awal menjadi komposisi orisinal yang memiliki awal, perkembangan konflik musikal, klimaks, dan penutup yang memuaskan.',
        ],
        formula: 'Ide Awal (Motif/Chord) -> Pengembangan Struktur -> Variasi Harmoni & Dinamika -> Penyempurnaan Karya',
        musicalExample: {
          description: 'Contoh progresi komposisi atmosferik: Am9 -> Fmaj7 -> Cmaj7 -> G6.',
          notesLabel: 'Am · Fmaj7 · Cmaj7 · G',
          sampleMidis: [57, 53, 48, 55],
        },
        visualType: 'elements',
        visualCaption: 'Sintesis seluruh elemen musik menjadi karya komposisi orisinal yang utuh.',
        guitarApplication:
          'Rekam progresi 4 chord orisinal Anda, lalu buat melodi tunggal di atasnya menggunakan nada-nada target chord + scale pilihan Anda.',
        conclusion:
          'Teori musik tidak pernah membatasi kreativitas—justru teori membebaskan Anda mewujudkan suara yang ada di imajinasi menjadi musik nyata.',
        miniQuiz: {
          question: 'Bagaimana peran teori musik yang paling tepat dalam proses Music Composition?',
          options: [
            'Sebagai alat bantu memahami pilihan suara agar ide kreatif lebih mudah diwujudkan',
            'Sebagai aturan kaku yang melarang eksperimen baru',
            'Hanya berguna untuk musik klasik abad ke-18',
          ],
          correctIndex: 0,
          explanation: 'Teori musik adalah peta dan bahasa deskriptif yang membantu komposer mengeksplorasi ide kreatif secara sadar dan efektif.',
        },
      },
    ],
  },
]
