const MINDMAP_DATA = {
  title: "Mind Map: Quality Basics and Software Testing",
  subtitle: "Oleh Kelompok 6",
  members: [
    "Aiman Gandra Al Islamy - 102022430004",
    "Fathur Rahman - 102022400185",
    "Jabriel Bamasena Javier Rahardjanto - 102022430030",
    "Ridanar Permana Putra - 102022400266",
  ],
  repository: "https://github.com/jabrielbams/Mindmap-PIS-Kelompok6",
  nodes: [
    // ─── ROOT ────────────────────────────────────
    {
      id: "root",
      title: "Pengujian dan Implementasi Sistem",
      parent: null,
    },

    // ─── LEVEL 1 ────────────────────────────────
    {
      id: "Software Testing",
      title: "Software Testing",
      parent: "root",
      color: "#6366f1",
    },
    {
      id: "Quality Basics",
      title: "Quality Basics",
      parent: "root",
      color: "#34d399",
    },

    // ─── LEVEL 2: Cabang Software Testing ───────────────
    {
      id: "Definisi Testing",
      title: "Definisi Testing",
      parent: "Software Testing",
      color: "#6366f1",
      detail: `
                <p>Proses mengevaluasi perangkat lunak dengan tujuan mencari kesalahan (errors)</p>
                <p><strong>Testing BUKAN</strong></p>
                <ul>
                    <li>Tahap / Fase projek</li>
                    <li>Hanya mencari kode yang rusak</li>
                    <li>Final Exam</li>
                    <li>"Debugging"</li>
                </ul>
            `,
    },
    {
      id: "alasan_testing",
      title: "Mengapa kita harus menguji software?",
      parent: "Software Testing",
      color: "#6366f1",
      detail: `
                <p><strong>Alasan utama:</strong></p>
                <ul>
                    <li>Proses pengembangan perangkat lunak tidak mampu menghasilkan software bebas cacat</li>
                    <li>Jika proses pengembangan sempurna, pengujian tidak diperlukan</li>
                    <li><strong>Kenyataannya:</strong> selalu ada kemungkinan cacat</li>
                </ul>
            `,
    },
    {
      id: "Principle of software testing",
      title: "Principle of software testing",
      parent: "Software Testing",
      color: "#818cf8",
      detail: `
                <p><strong>Mengapa prinsip software testing penting ?</strong></p>
                <p>Prinsip pengujian penting bagi spesialis/insinyur pengujian karena memberikan dasar untuk mengembangkan pengetahuan dan keterampilan dalam pengujian.</p>
            `,
    },
    {
      id: "Developer are not good teaster",
      title: "Developer are not good tester",
      parent: "Software Testing",
      color: "#818cf8",
      detail: `
                <p><strong>Mengapa developer tidak cocok sebagai tester?</strong></p>
                <p>Masalah utama dalam pengujian oleh pengembang adalah kesalahpahaman persyaratan. Jika pengembang salah memahami persyaratan, maka seberapa teliti pun pengembang menguji aplikasi, ia tidak akan pernah menemukan kesalahannya.</p>
            `,
    },
    {
      id: "Faktor yang dapat mempengaruhi",
      title: "Faktor yang dapat mempengaruhi pengujian",
      parent: "Software Testing",
      color: "#818cf8",
    },
    {
      id: "Independent Testing",
      title: "Independent Testing",
      parent: "Software Testing",
      color: "#818cf8",
      detail: `
                <p><strong>Independent testing</strong> dilakukan oleh pihak ketiga yang tidak terlibat dalam pengembangan perangkat lunak. Hal ini penting untuk memastikan objektivitas dan mengidentifikasi cacat yang mungkin terlewatkan oleh tim pengembang.</p>
            `,
    },

    // ─── LEVEL 2: Cabang Quality Basics ────────────
    {
      id: "Quality Assurance Versus Quality Control",
      title: "Quality Assurance Versus Quality Control",
      parent: "Quality Basics",
      color: "#34d399",
    },
    {
      id: "Quality, A Closer Look",
      title: "Quality, A Closer Look",
      parent: "Quality Basics",
      color: "#34d399",
    },
    {
      id: "What is quality software",
      title: "What is quality software?",
      parent: "Quality Basics",
      color: "#34d399",
      detail: `
                <p><strong>Quality Software</strong> mengukur apakah perangkat lunak tersebut memenuhi persyaratan yang ditentukan. didalam nya ada dua persyaratan yaitu secara fungsional dan non-fungsional</p>
            `,
    },
    {
      id: "The Cost of Quality",
      title: "The Cost of Quality",
      parent: "Quality Basics",
      color: "#34d399",
      detail: `<p><strong>Cost of Quality</strong> mengacu pada total biaya yang terkait dengan memastikan bahwa perangkat lunak memenuhi standar kualitas.</p>`,
    },
    {
      id: "Faktor yang mempengaruhi",
      title: "Faktor yang mempengaruhi kualitas software",
      parent: "Quality Basics",
      color: "#34d399",
      detail: `<p><strong>Faktor yang mempengaruhi kualitas software berdasarkan McCall’s Triangle of Quality:</strong></p>
                <ul>
                <li>Operasi Produk - bagaimana software bekerja saat digunakan (kinerja, keandalan, kemudahan pakai).</li>
                <li>Revisi Produk - kemampuan software untuk diperbaiki atau dikembangkan (maintainability, fleksibilitas).</li>
                <li>Transisi Produk - kemampuan software beradaptasi di lingkungan baru (portabilitas, kompatibilitas).</li>
                </ul>`,
    },

    // ─── LEVEL 3: Cabang principle of software testing ────────────
    {
      id: "Prinsip Testing",
      title: "Prinsip Testing",
      parent: "Principle of software testing",
      color: "#a78bfa",
      detail: `
                <p><strong>Prinsip Testing:</strong></p>
                <ul>
                <li>Pengujian menunjukkan adanya cacat (defect)</li>
                <li>Pengujian menyeluruh (exhaustive testing) tidak mungkin dilakukan</li>
                <li>Pengujian sejak dini (early testing)</li>
                <li>Pengelompokan cacat (defect clustering)</li>
                <li>Paradoks pestisida (pesticide paradox)</li>
                <li>Pengujian bergantung pada konteks (testing is context dependent)</li>
                <li>Kekeliruan ketiadaan kesalahan (absence-of-errors fallacy)</li>
                <li>Pengujian harus direncanakan dan dilakukan sejak awal proses perangkat lunak</li>
                <li>Data cacat yang ditemukan harus digunakan untuk memfokuskan pengujian berikutnya</li>
                <li>Pengujian harus dilakukan secara bertahap (incremental)</li>
                <li>Pengujian harus berfokus pada pengecualian (exceptions)</li>
                </ul>`,
    },

    // ─── LEVEL 3: Cabang Faktor yang dapat mempengaruhi ────────────
    {
      id: "People Relationship",
      title: "People Relationship",
      parent: "Faktor yang dapat mempengaruhi",
      color: "#818cf8",
      detail: `
                <p><strong>Mengapa berpengaruh?</strong></p>
                <p>Berbagai sudut pandang seseorang mengenai kata "testing" dapat menjadi hal yang memengaruhi software testing secara keseluruhan. Misalnya, jika seseorang memiliki pandangan negatif terhadap testing, mereka mungkin tidak akan memberikan perhatian yang cukup pada proses pengujian, yang dapat menyebabkan cacat yang tidak terdeteksi.</p>
            `,
    },
    {
      id: "Scope of Testing",
      title: "Scope of Testing",
      parent: "Faktor yang dapat mempengaruhi",
      color: "#818cf8",
      detail: `
                <p><strong>Scope of Testing</strong></p>
                <p>Scope testing mencakup berbagai aspek dari pengujian perangkat lunak, termasuk:</p>
                <ul>
                <li>Pengujian fungsional</li>
                <li>Pengujian non-fungsional</li>
                <li>Pengujian keamanan</li>
                <li>Pengujian kinerja</li>
                </ul>
                <p><strong>Tujuan utamanya</strong> adalah mengetahui alasan mengapa perangkat lunak perlu diuji</p>
                <p><strong>Fokus utamanya</strong> menemukan cacat (defects) dalam perangkat lunak sedini mungkin</p>
                <p><strong>Keuntungan utamanya</strong> Biaya perbaikan jauh lebih murah & proses development makin matang.</p>
                `,
    },
    {
      id: "Understanding the value of life cycle testing",
      title: "Understanding the value of life cycle testing",
      parent: "Faktor yang dapat mempengaruhi",
      color: "#818cf8",
      detail: ` <p><strong>Mengapa ini penting?</strong></p>
                <p>karena pendekatan tradisional yang melakukan pengujian hanya di akhir siklus pengembangan memiliki beberapa <strong>kerugian</strong></p>
            `,
    },
    {
      id: "Poor test planning",
      title: "Poor test planning",
      parent: "Faktor yang dapat mempengaruhi",
      color: "#818cf8",
      detail: ` <p><strong>Mengapa ini penting?</strong></p>
                <p>Perencanaan pengujian yang buruk dapat menyebabkan pengujian yang tidak efektif, yang pada gilirannya dapat menyebabkan cacat yang tidak terdeteksi dalam perangkat lunak. Hal ini dapat mengakibatkan kerugian finansial, reputasi yang rusak, dan bahkan risiko keselamatan.</p>`,
    },

    // ─── LEVEL 3: Cabang Independent Testing ────────────
    {
      id: "Manfaat Independent Testing",
      title: "Manfaat Independent Testing",
      parent: "Independent Testing",
      color: "#818cf8",
      detail: `
                <p><strong>Manfaat Independent Testing</strong></p>
                <p>Manfaat dari independent testing antara lain:</p>
                <ul>
                <li>Mengurangi bias dalam pengujian</li>
                <li>Meningkatkan kepercayaan terhadap hasil pengujian</li>
                <li>Mengidentifikasi cacat yang mungkin tidak terdeteksi oleh tim pengembang</li>
                </ul>
              `,
    },

    {
      id: "Role",
      title: "Peran dalam Independent Testing",
      parent: "Independent Testing",
      color: "#818cf8",
    },

    // ─── LEVEL 3: Cabang Quality Assurance vs Quality Control ────────────
    {
      id: "Quality Assurance",
      title: "Quality Assurance",
      parent: "Quality Assurance Versus Quality Control",
      color: "#34d399",
      detail: `
                <p><strong>Quality Assurance (QA)</strong> merupakan sebuah aktivitas yang berfokus kedalam Proses, Jadi jika tidak ada proses atau alur kerja tidak bisa melakukan perannya. QA melibatkan kegiatan seperti perencanaan kualitas, audit proses, dan pelatihan tim untuk memastikan bahwa standar kualitas terpenuhi.</p>
            `,
    },
    {
      id: "Quality Control",
      title: "Quality Control",
      parent: "Quality Assurance Versus Quality Control",
      color: "#34d399",
      detail: `
                <p><strong>Quality Control (QC)</strong> memiliki peran untuk membandingkan Produk yang telah dihasil kan oleh QA dengan standar perusahaan yang berlaku. QC melibatkan kegiatan seperti pengujian produk, inspeksi, dan verifikasi untuk memastikan bahwa produk memenuhi standar kualitas yang ditetapkan.</p>
              `,
    },

    // ─── LEVEL 3: Cabang Quality, A Closer Look ────────────
    {
      id: "Definisi Kualitas",
      title: "Definisi Kualitas",
      parent: "Quality, A Closer Look",
      color: "#34d399",
      detail: `
                <p><strong>Kualitas</strong> merupakan aspek penting dalam menentukan ruang lingkup pengujian perangkat lunak.</p>
                <ul>
                <li>Kualitas berlandaskan pada kepuasan pelanggan.</li>
                <li>Organisasi perlu mendefinisikan kualitas sebelum dapat mencapainya.</li>
                <li>Manajemen harus memimpin setiap upaya peningkatan kualitas dalam organisasi.</li>
                </ul>
              `,
    },
    {
      id: "Perspektif Kualitas",
      title: "Perspektif Kualitas",
      parent: "Quality, A Closer Look",
      color: "#34d399",
      detail: `
                <p><strong>Perspektif Kualitas:</strong></p>
                <ul>
                <li>Transcendent</li>
                <li>Product-based</li>
                <li>User-based</li>
                <li>Development-Based</li>
                <li>Value-based</li>
                </ul>
              `,
    },
    {
      id: "Quality in Fact vs in Perception",
      title: "Quality in Fact vs in Perception",
      parent: "Quality, A Closer Look",
      color: "#34d399",
    },

    // ─── LEVEL 3: What is quality software ────────────
    {
      id: "Persyaratan Non-Fungsional",
      title: "Persyaratan Non-Fungsional",
      parent: "What is quality software",
      color: "#34d399",
      detail: `
                <p>menentukan bagaimana suatu sistem seharusnya bekerja. Persyaratan ini juga menentukan atribut kualitas yang dapat mencakup, misalnya, fitur pemulihan bencana, portabilitas, privasi, keamanan, dukungan, dan kegunaan </p>
              `,
    },
    {
      id: "Persyaratan Fungsional",
      title: "Persyaratan Fungsional",
      parent: "What is quality software",
      color: "#34d399",
      detail: `
                <p>berupa serangkaian perhitungan, detail teknis, pengolahan data, atau fungsi spesifik apa pun yang menentukan apa yang seharusnya dicapai atau dilakukan oleh perangkat lunak/sistem</p>
              `,
    },
    {
      id: "Standar Kualitas Perangkat Lunak",
      title: "Standar Kualitas Perangkat Lunak",
      parent: "What is quality software",
      color: "#34d399",
      detail: `
                <p>Standar kualitas perangkat lunak adalah serangkaian aturan dan pedoman yang digunakan untuk menilai dan memastikan bahwa perangkat lunak memenuhi kriteria kualitas tertentu. Model Consortium for Information & Software Quality (CISQ)</p>
                <ul>
                <li>Reliability (Keandalan): Biar nggak gampang crash (Aplikasi mati = User lari).</li>
                <li>Security (Keamanan):  Biar nggak di-hack (Data bocor = Masalah hukum/UU PDP)</li>
                <li>Performance (Efisiensi Kinerja): Biar nggak lemot (Aplikasi lambat = User emosi)</li>
                <li>Maintainability (Pemeliharaan):  Biar gampang diperbaiki/di-update (Kalo kodenya berantakan = Developer stres)</li>
                </ul>
              `,
    },

    // ─── LEVEL 3: Cabang The Cost of Quality ────────────
    {
      id: "Komponen utama",
      title: "Komponen utama",
      parent: "The Cost of Quality",
      color: "#34d399",
    },
    {
      id: "Strategi Optimasi Cost",
      title: "Strategi Optimasi Cost",
      parent: "The Cost of Quality",
      color: "#34d399",
    },
    {
      id: "Prinsip Quality is Free",
      title: "Prinsip Quality is Free",
      parent: "The Cost of Quality",
      color: "#34d399",
      detail: `
                <p><strong>Prinsip Quality is Free</strong></p>
                <ul>
                <li>Kualitas adalah investasi, bukan biaya tambahan.</li>
                <li>Mencegah lebih murah daripada memperbaiki kesalahan.</li>
                <li>Mengurangi pemborosan seperti rework, garansi, dan komplain.</li>
                <li>DIRFT (Do It Right the First Time): kerjakan benar sejak awal.</li>
                <li>ROI tinggi: sedikit biaya pencegahan bisa menurunkan biaya kegagalan secara besar.</li>
                <p>Intinya: Yang mahal itu kesalahan, bukan kualitas.</p>
                </ul>
              `,
    },

    // ─── LEVEL 4: Cabang Strategi Optimasi Cost ────────────
    {
      id: "Memperkuat investasi awal",
      title: "Memperkuat Investasi Awal",
      parent: "Strategi Optimasi Cost",
      color: "#34d399",
      detail: `
                <p><strong>Memperkuat Investasi Awal</strong></p>
                <p>A. Investasi Pencegahan</p>
                <ul>
                <li>Menerapkan standar coding & desain yang kuat</li>
                <li>Pelatihan tim secara berkala</li>
                <li>Otomatisasi pengujian untuk deteksi dini cacat</li>
                </ul>
                <p>B. Investasi Deteksi</p>
                <ul>
                <li>Meningkatkan test coverage</li>
                <li>Melakukan code review secara rutin</li>
                <li>Menggunakan tools pengujian berbasis AI</li>
                </ul>
              `,
    },
    {
      id: "Menekan biaya kegagalan",
      title: "Menekan Biaya Kegagalan",
      parent: "Strategi Optimasi Cost",
      color: "#34d399",
      detail: `
                <p><strong>Menekan Biaya Kegagalan</strong></p>
                <p>A. Mengurangi Kegagalan Internal</p>
                <ul>
                <li>Gunakan tools pelacakan bug (issue tracking)</li>
                <li>Tingkatkan teknik debugging</li>
                <li>Perbaiki komunikasi tim dev & QA</li>
                </ul>
                <p>B. Mengurangi Kegagalan Eksternal</p>
                <ul>
                <li>Manfaatkan feedback pelanggan</li>
                <li>Dukungan pelanggan proaktif</li>
                <li>Beta testing & UAT ketat sebelum rilis</li>
                </ul>
              `,
    },
    {
      id: "Monitoring, Budaya, dan Metodologi",
      title: "Monitoring, Budaya, dan Metodologi",
      parent: "Strategi Optimasi Cost",
      color: "#34d399",
      detail: `
                <p><strong>Monitoring, Budaya, dan Metodologi</strong></p>
                <p>A. Monitoring & Analisis</p>
                <ul>
                <li>Pantau metrik CoQ secara rutin</li>
                <li>Lakukan Root Cause Analysis (RCA)</li>
                <li>Benchmark dengan standar industri</li>
                </ul>
                <p>B. Budaya Kualitas</p>
                <ul>
                <li>Tanamkan bahwa kualitas adalah tanggung jawab semua tim</li>
                <li>Berikan insentif untuk peningkatan kualitas</li>
                </ul>
                <p>C. Metodologi Pengembangan</p>
                <ul>
                <li>Adopsi Agile untuk iterasi cepat & feedback</li>
                <li>Terapkan CI/CD untuk efisiensi dan konsistensi rilis</li>
                </ul>
              `,
    },

    // ─── LEVEL 4: Cabang Peran dalam Independent testing ────────────
    {
      id: "Test Manager",
      title: "Test Manager",
      parent: "Role",
      color: "#818cf8",
      detail: `
                <p><strong>Test Manager</strong></p>
                <ul>
                <li>Mengelola proses pengujian</li>
                <li>Mengatur sumber daya pengujian</li>
                <li>Mengkoordinasikan antara tim pengembang dan tim QA</li>
                </ul>
              `,
    },

    {
      id: "Testers",
      title: "Testers",
      parent: "Role",
      color: "#818cf8",
      detail: `
                <p><strong>Testers</strong></p>
                <ul>
                <li>Bertanggung jawab untuk mengembangkan kasus uji (test cases) dan prosedur.</li>
                <li>Mengidentifikasi dan melaporkan cacat</li>
                <li>Berkolaborasi dengan pengembang untuk reproduksi dan penyelesaian cacat</li>
                </ul>
              `,
    },

    // ─── LEVEL 4: Cabang Komponen utama cost of quality ────────────
    {
      id: "Biaya Pencegahan",
      title: "Biaya Pencegahan",
      parent: "Komponen utama",
      color: "#34d399",
      detail: `
                <p><strong>Biaya Pencegahan</strong> adalah biaya yang dikeluarkan untuk mencegah terjadinya cacat dalam produk atau layanan.</p>
                <ul>
                <li>Pelatihan & pengembangan tim</li>
                <li>Peningkatan proses</li>
                <li>Tinjauan desain</li>
                <li>Perencanaan mutu</li>
                </ul>
              `,
    },
    {
      id: "Biaya Penilaian",
      title: "Biaya Penilaian",
      parent: "Komponen utama",
      color: "#34d399",
      detail: `
                <p><strong>Biaya Penilaian</strong> Appraisal Cost/Biaya untuk mengevaluasi dan memastikan kualitas sesuai standar.</p>
                <ul>
                <li>Pengujian (unit, integrasi, sistem, UAT)</li>
                <li>Inspeksi kode</li>
                <li>Audit kualitas</li>
                <li>Pengendalian mutu</li>
                </ul>
              `,
    },
    {
      id: "Biaya Kegagalan Internal",
      title: "Biaya Kegagalan Internal",
      parent: "Komponen utama",
      color: "#34d399",
      detail: `
                <p><strong>Biaya Kegagalan Internal</strong> Internal Failure Cost/Biaya akibat cacat yang ditemukan sebelum rilis ke pelanggan.</p>
                <ul>
                <li>Pengerjaan ulang</li>
                <li>Debugging</li>
                <li>Pengujian ulang</li>
                </ul>
              `,
    },
    {
      id: "Biaya Kegagalan Eksternal",
      title: "Biaya Kegagalan Eksternal",
      parent: "Komponen utama",
      color: "#34d399",
      detail: `
                <p><strong>Biaya Kegagalan Eksternal</strong> External Failure Cost/Biaya akibat cacat yang ditemukan setelah produk digunakan pelanggan.</p>
                <ul>
                <li>Dukungan pelanggan</li>
                <li>Pengembalian dana</li>
                <li>Patch & pembaruan</li>
                <li>Kerugian penjualan & reputasi</li>
                </ul>
              `,
    },

    // ─── LEVEL 5: Cabang Quality in Fact vs in Perception ────────────
    {
      id: "Quality in Fact",
      title: "Quality in Fact",
      parent: "Quality in Fact vs in Perception",
      color: "#34d399",
      detail: `
                <p><strong>Quality in Fact</strong></p>
                <ul>
                <li>Perspektif perusahaan/developer</li>
                <li>Fokus pada: Proses yang benar, Standar yang terpenuhi,Produk sesuai dengan spesifikasi</li>
                </ul>
              `,
    },
    {
      id: "Quality in Perception",
      title: "Quality in Perception",
      parent: "Quality in Fact vs in Perception",
      color: "#34d399",
      detail: `
                <p><strong>Quality in Perception</strong></p>
                <ul>
                <li>Perspektif pelanggan</li>
                <li>Fokus pada: Kepuasan, Pengalaman dan Harapan</li>
                </ul>
              `,
    },
  ],
};
