export interface MusicDictionaryEntry {
  id: string
  term: string
  category: 'Basic Theory' | 'Harmony & Chords' | 'Scales & Notes' | 'Guitar Technique' | 'Rhythm & Tempo'
  definition: string
  example?: string
}

export const MUSIC_DICTIONARY: MusicDictionaryEntry[] = [
  {
    id: 'dict-arpeggio',
    term: 'Arpeggio',
    category: 'Guitar Technique',
    definition:
      'Teknik memainkan nada-nada penyusun sebuah chord satu per satu secara berurutan (naik atau turun) alih-alih dibunyikan bersamaan.',
    example: 'Memetik nada C - E - G - B secara berurutan pada chord Cmaj7.',
  },
  {
    id: 'dict-alternate-picking',
    term: 'Alternate Picking',
    category: 'Guitar Technique',
    definition:
      'Teknik memetik senar dengan gerakan pick bergantian ke bawah (downstroke) dan ke atas (upstroke) secara konsisten.',
  },
  {
    id: 'dict-barre-chord',
    term: 'Barre Chord',
    category: 'Guitar Technique',
    definition:
      'Teknik menekan beberapa atau seluruh senar pada satu fret secara bersamaan menggunakan satu jari (biasanya telunjuk) sebagai pengganti nut.',
    example: 'Bentuk F Major pada fret ke-1 (1-3-3-2-1-1).',
  },
  {
    id: 'dict-bend',
    term: 'Bending (String Bend)',
    category: 'Guitar Technique',
    definition:
      'Mendorong atau menarik senar di fretboard agar tegangan meningkat sehingga tinggi nada (pitch) naik sebesar setengah hingga satu nada penuh.',
  },
  {
    id: 'dict-blue-note',
    term: 'Blue Note',
    category: 'Scales & Notes',
    definition:
      'Nada ke-5 yang diturunkan (b5 / #4) yang disisipkan ke dalam Minor Pentatonic untuk menciptakan warna suara blues yang ekspresif.',
    example: 'Nada Eb di dalam A Blues Scale (A - C - D - Eb - E - G).',
  },
  {
    id: 'dict-bpm',
    term: 'BPM (Beats Per Minute)',
    category: 'Rhythm & Tempo',
    definition:
      'Satuan pengukur kecepatan tempo musik berdasarkan jumlah ketukan yang terjadi dalam satu menit.',
    example: '60 BPM = 1 ketukan per detik; 120 BPM = 2 ketukan per detik.',
  },
  {
    id: 'dict-cadence',
    term: 'Cadence (Kadens)',
    category: 'Harmony & Chords',
    definition:
      'Rangkaian dua atau lebih chord di akhir sebuah frasa atau bagian lagu yang memberikan kesan selesai, istirahat, atau menggantung.',
    example: 'Authentic Cadence: V (G7) menuju I (C).',
  },
  {
    id: 'dict-chord',
    term: 'Chord (Akor)',
    category: 'Harmony & Chords',
    definition:
      'Kombinasi minimal tiga nada berbeda yang dibunyikan bersamaan berdasarkan susunan interval tertentu untuk membentuk harmoni.',
  },
  {
    id: 'dict-chord-inversion',
    term: 'Chord Inversion',
    category: 'Harmony & Chords',
    definition:
      'Susunan chord di mana nada selain Root (seperti nada ke-3 atau ke-5) diletakkan sebagai nada bas terendah.',
    example: 'C/E menempatkan E sebagai bas dari chord C Major.',
  },
  {
    id: 'dict-circle-of-fifths',
    term: 'Circle of Fifths',
    category: 'Harmony & Chords',
    definition:
      'Diagram melingkar yang menyusun seluruh 12 kunci berdasarkan jarak Perfect 5th searah jarum jam dan Perfect 4th berlawanan arah.',
  },
  {
    id: 'dict-consonance',
    term: 'Consonance (Konsonan)',
    category: 'Harmony & Chords',
    definition:
      'Gabungan nada yang terdengar stabil, selaras, dan nyaman tanpa menuntut penyelesaian lebih lanjut.',
  },
  {
    id: 'dict-crescendo',
    term: 'Crescendo',
    category: 'Basic Theory',
    definition:
      'Tanda dinamika yang menginstruksikan pemain untuk menaikkan volume suara secara bertahap dari lembut ke keras.',
  },
  {
    id: 'dict-diatonic',
    term: 'Diatonic',
    category: 'Scales & Notes',
    definition:
      'Nada atau chord yang sepenuhnya berasal dari dalam satu tangga nada 7-nada tertentu tanpa memakai nada pinjaman di luar tangga nada tersebut.',
  },
  {
    id: 'dict-diminished',
    term: 'Diminished Chord',
    category: 'Harmony & Chords',
    definition:
      'Triad berkarakter tegang yang disusun dengan formula 1 - b3 - b5 (dua interval Minor 3rd berturut-turut).',
  },
  {
    id: 'dict-dissonance',
    term: 'Dissonance (Disonan)',
    category: 'Harmony & Chords',
    definition:
      'Gabungan nada yang menciptakan ketegangan akustik dan dorongan harmonis menuju resolusi konsonan.',
  },
  {
    id: 'dict-dominant',
    term: 'Dominant (V / V7)',
    category: 'Harmony & Chords',
    definition:
      'Derajat ke-5 dalam tangga nada yang memiliki fungsi ketegangan terkuat untuk mengarahkan harmoni pulang menuju Tonic (I).',
  },
  {
    id: 'dict-dynamics',
    term: 'Dynamics (Dinamika)',
    category: 'Basic Theory',
    definition:
      'Variasi tingkat keras dan lembutnya bunyi musik (dari pianissimo pp hingga fortissimo ff) untuk menciptakan kontras emosional.',
  },
  {
    id: 'dict-enharmonic',
    term: 'Enharmonic',
    category: 'Scales & Notes',
    definition:
      'Dua penulisan nama nada berbeda yang memiliki tinggi frekuensi/pitch yang persis sama, seperti C# dan Db.',
  },
  {
    id: 'dict-fingerstyle',
    term: 'Fingerstyle',
    category: 'Guitar Technique',
    definition:
      'Gaya bermain gitar dengan memetik senar langsung menggunakan ujung jari tangan kanan untuk memadukan bass, harmoni, dan melodi.',
  },
  {
    id: 'dict-flat',
    term: 'Flat (b)',
    category: 'Scales & Notes',
    definition:
      'Tanda aksidental yang menurunkan tinggi nada sebesar 1 semitone (setengah nada / 1 fret ke arah headstock).',
  },
  {
    id: 'dict-fretboard',
    term: 'Fretboard (Fingerboard)',
    category: 'Guitar Technique',
    definition:
      'Permukaan kayu di bagian depan neck gitar yang dilengkapi bilah-bilah fret logam tempat jari menekan senar untuk mengubah nada.',
  },
  {
    id: 'dict-hammer-on',
    term: 'Hammer-on',
    category: 'Guitar Technique',
    definition:
      'Teknik legato dengan mengetukkan jari tangan kiri ke fret lebih tinggi secara tegas sehingga nada baru berbunyi tanpa dipetik ulang.',
  },
  {
    id: 'dict-harmony',
    term: 'Harmony (Harmoni)',
    category: 'Basic Theory',
    definition:
      'Aspek vertikal musik yang mempelajari gabungan nada simultan, pembentukan chord, serta alur pergerakan progresi akor.',
  },
  {
    id: 'dict-interval',
    term: 'Interval',
    category: 'Scales & Notes',
    definition:
      'Jarak tinggi-rendah antara dua nada, diukur berdasarkan jumlah langkah huruf dan jumlah semitone.',
    example: 'C ke E adalah Major 3rd (4 semitone); C ke G adalah Perfect 5th (7 semitone).',
  },
  {
    id: 'dict-key-signature',
    term: 'Key Signature (Tanda Mula)',
    category: 'Basic Theory',
    definition:
      'Kumpulan tanda sharp (#) atau flat (b) di awal paranada yang menunjukkan tangga nada atau kunci dasar sebuah karya.',
  },
  {
    id: 'dict-melody',
    term: 'Melody (Melodi)',
    category: 'Basic Theory',
    definition:
      'Rangkaian nada tunggal yang bergerak secara horizontal dari waktu ke waktu membentuk tema utama yang mudah dinyanyikan.',
  },
  {
    id: 'dict-metronome',
    term: 'Metronome',
    category: 'Rhythm & Tempo',
    definition:
      'Alat bantu musisi yang menghasilkan bunyi klik teratur sesuai angka BPM tertentu untuk melatih ketepatan tempo dan ritme.',
  },
  {
    id: 'dict-modes',
    term: 'Modes (Modal Scales)',
    category: 'Scales & Notes',
    definition:
      'Tujuh tangga nada turunan Major Scale (Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian) dengan karakter warna suara masing-masing.',
  },
  {
    id: 'dict-modulation',
    term: 'Modulation (Modulasi)',
    category: 'Harmony & Chords',
    definition:
      'Perpindahan pusat kunci (tonality) dari satu nada dasar ke nada dasar lain di tengah berlangsungnya komposisi.',
  },
  {
    id: 'dict-octave',
    term: 'Octave (Oktaf)',
    category: 'Scales & Notes',
    definition:
      'Interval antara satu nada dengan nada bernama sama yang memiliki frekuensi dua kali lipat lebih tinggi atau setengah kali lebih rendah (jarak 12 semitone).',
  },
  {
    id: 'dict-palm-muting',
    term: 'Palm Muting',
    category: 'Guitar Technique',
    definition:
      'Teknik meredam getaran senar secara ringan dengan sisi telapak tangan kanan di dekat bridge untuk menghasilkan suara ritmis yang ketat.',
  },
  {
    id: 'dict-pentatonic',
    term: 'Pentatonic Scale',
    category: 'Scales & Notes',
    definition:
      'Tangga nada 5-nada yang sangat populer untuk melodi dan improvisasi gitar karena minim disonansi.',
  },
  {
    id: 'dict-pull-off',
    term: 'Pull-off',
    category: 'Guitar Technique',
    definition:
      'Teknik legato kebalikan dari hammer-on, dilakukan dengan menarik lembut senar menggunakan jari tangan kiri menuju nada lebih rendah.',
  },
  {
    id: 'dict-rhythm',
    term: 'Rhythm (Ritme)',
    category: 'Rhythm & Tempo',
    definition:
      'Pola panjang-pendek durasi nada dan jeda diam yang terorganisir di atas ketukan dan birama lagu.',
  },
  {
    id: 'dict-root-note',
    term: 'Root Note',
    category: 'Harmony & Chords',
    definition:
      'Nada dasar yang menjadi titik acuan penamaan sebuah chord atau tangga nada (misal nada C pada chord Cmaj7).',
  },
  {
    id: 'dict-scale',
    term: 'Scale (Tangga Nada)',
    category: 'Scales & Notes',
    definition:
      'Urutan nada yang disusun secara teratur berdasarkan pola interval tertentu dari nada terendah hingga oktafnya.',
  },
  {
    id: 'dict-semitone',
    term: 'Semitone (Half Step)',
    category: 'Scales & Notes',
    definition:
      'Jarak nada terkecil dalam sistem tangga nada Barat standar, setara dengan perpindahan 1 fret pada gitar.',
  },
  {
    id: 'dict-sharp',
    term: 'Sharp (#)',
    category: 'Scales & Notes',
    definition:
      'Tanda aksidental yang menaikkan tinggi nada sebesar 1 semitone (setengah nada / 1 fret ke arah bridge).',
  },
  {
    id: 'dict-standard-tuning',
    term: 'Standard Tuning',
    category: 'Guitar Technique',
    definition:
      'Setelan nada baku pada gitar enam senar dari senar 6 ke senar 1: E2 - A2 - D3 - G3 - B3 - E4.',
  },
  {
    id: 'dict-strumming',
    term: 'Strumming',
    category: 'Guitar Technique',
    definition:
      'Teknik menyapu beberapa atau seluruh senar gitar secara berirama ke bawah (downstrum) dan ke atas (upstrum) untuk memainkan chord.',
  },
  {
    id: 'dict-suspended',
    term: 'Suspended Chord (sus2 / sus4)',
    category: 'Harmony & Chords',
    definition:
      'Chord tanpa nada ke-3 yang digantikan oleh nada ke-2 (sus2) atau ke-4 (sus4) sehingga terdengar netral dan terbuka.',
  },
  {
    id: 'dict-syncopation',
    term: 'Syncopation (Sinkopasi)',
    category: 'Rhythm & Tempo',
    definition:
      'Penekanan ritmis pada ketukan lemah atau di antara ketukan utama (off-beat) untuk menciptakan groove yang dinamis.',
  },
  {
    id: 'dict-tempo',
    term: 'Tempo',
    category: 'Rhythm & Tempo',
    definition:
      'Kecepatan aliran ketukan dalam musik, dinyatakan melalui istilah seperti Largo, Andante, Allegro, maupun angka BPM.',
  },
  {
    id: 'dict-timbre',
    term: 'Timbre (Warna Suara)',
    category: 'Basic Theory',
    definition:
      'Kualitas unik warna suara suatu instrumen atau vokal yang membedakannya dari sumber bunyi lain meski bernada sama.',
  },
  {
    id: 'dict-tonality',
    term: 'Tonality (Tonalitas)',
    category: 'Harmony & Chords',
    definition:
      'Sistem musik di mana nada-nada dan chord berpusat pada satu nada atau chord Tonic sebagai titik pulang.',
  },
  {
    id: 'dict-triad',
    term: 'Triad',
    category: 'Harmony & Chords',
    definition:
      'Chord dasar tiga nada yang terdiri dari Root (1), 3rd, dan 5th (Major, Minor, Diminished, Augmented).',
  },
  {
    id: 'dict-vibrato',
    term: 'Vibrato',
    category: 'Guitar Technique',
    definition:
      'Variasi naik-turun pitch secara cepat, halus, dan teratur pada satu nada yang sedang ditahan agar terdengar ekspresif.',
  },
  {
    id: 'dict-whole-tone',
    term: 'Whole Tone (Whole Step)',
    category: 'Scales & Notes',
    definition:
      'Jarak nada sebesar dua semitone, setara dengan perpindahan 2 fret pada satu senar gitar.',
  },
]
