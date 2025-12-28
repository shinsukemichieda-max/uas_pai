// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
   {
    "id": 1,
    "soal": "Dalam Islam, individu memiliki tanggung jawab terhadap keluarganya. Berikut beberapa pernyataan:<br>Pernyataan yang menunjukkan tanggung jawab individu terhadap keluarga adalah....</br><br>1)	Membantu memenuhi kebutuhan keluarga sesuai dengan kemampuannya.</br><br>2)	Mengabaikan nasihat orang tua karena memiliki kebebasan pribadi.</br><br>3)	Menjaga hubungan baik dengan anggota keluarga dan saling menghormati.</br><br>Dalam Islam, manusia memiliki fitrah yang membimbingnya untuk memahami ajaran agama. Berikut beberapa pernyataan:</br><br>Manakah pernyataan yang benar terkait peran fitrah dalam memahami ajaran Islam?</br><br>1)	Fitrah manusia selalu mendorong seseorang untuk mencari kebenaran.</br><br>2)	Islam diturunkan untuk menyesuaikan fitrah manusia yang suci.</br><br>3)	Manusia lahir dalam keadaan bebas dari pengaruh baik dan buruk</br><br>Hadis Nabi Muhammad SAW banyak memberikan motivasi kepada umat Islam untuk menuntut ilmu. Salah satu hadis yang menegaskan kewajiban menuntut ilmu bagi setiap Muslim berbunyi....</br>",
    "opsi_a": "Carilah ilmu walaupun sampai ke negeri Cina",
    "opsi_b": "Barang siapa mengajarkan ilmu, maka ia akan mendapat pahala yang terus mengalir",
    "opsi_c": "Menuntut ilmu itu wajib bagi setiap Muslim",
    "opsi_d": "Sebaik-baik manusia adalah yang paling bermanfaat bagi orang lain",
    "jawaban": "C",
    "rationale": "Hadis riwayat Ibnu Majah secara tegas menyatakan: 'Thalabul 'ilmi faridhatun 'ala kulli muslim' (Menuntut ilmu adalah kewajiban bagi setiap muslim)."
  },
  {
    "id": 2,
    "soal": "Ali melihat seekor burung membuat sarang dengan cara yang sama seperti burung lainnya sejak dahulu. Sementara itu, manusia dapat membangun berbagai jenis rumah dengan desain yang terus berkembang sesuai dengan ilmu pengetahuan dan teknologi. Fenomena ini menunjukkan bahwa....",
    "opsi_a": "Akal manusia memungkinkan mereka untuk berinovasi dan berkembang",
    "opsi_b": "Burung memiliki kecerdasan yang lebih tinggi dari manusia dalam membangun sarang",
    "opsi_c": "Manusia dan burung memiliki cara berpikir yang sama dalam membangun tempat tinggal",
    "opsi_d": "Kemampuan akal manusia terbatas seperti halnya insting burung dalam membuat sarang",
    "jawaban": "A",
    "rationale": "Berbeda dengan hewan yang bekerja berdasarkan insting statis, manusia dibekali akal untuk belajar, bereksperimen, dan mengembangkan peradaban secara dinamis."
  },
   {
    "id": 3,
    "soal": "Di sebuah kota, muncul gerakan yang melarang pendirian rumah ibadah bagi pemeluk agama minoritas dengan alasan menjaga ketertiban sosial. Hal ini menimbulkan pro dan kontra di masyarakat. Bagaimana seharusnya pemerintah dan masyarakat menyikapi situasi ini?",
    "opsi_a": "Mendukung larangan tersebut untuk menghindari potensi konflik yang lebih besar.",
    "opsi_b": "Mengupayakan dialog dan menjamin kebebasan beribadah sesuai dengan hak asasi manusia yang dijamin oleh konstitusi",
    "opsi_c": "Mengizinkan pendirian rumah ibadah hanya jika mayoritas masyarakat menyetujuinya.",
    "opsi_d": "Mengabaikan tuntutan kelompok minoritas agar tidak memicu konflik dengan kelompok mayoritas.",
    "jawaban": "B",
    "rationale": "Konstitusi menjamin kebebasan beragama bagi setiap warga negara. Solusi terbaik adalah dialog untuk mencapai pemahaman bersama tanpa melanggar hak asasi."
  },
   {
    "id": 4,
    "soal": "Dalam Islam, setiap individu memiliki hak kepemilikan atas harta benda yang diperolehnya secara halal. Oleh karena itu, tindakan yang dilarang dalam Islam karena melanggar hak milik orang lain adalah....",
    "opsi_a": "menggunakan harta dengan boros",
    "opsi_b": "menghindari pajak negara",
    "opsi_c": "menjual barang dengan harga tinggi",
    "opsi_d": "merampas atau mencuri harta orang lain",
    "jawaban": "D",
    "rationale": "Mencuri atau merampas secara langsung mengambil hak milik orang lain secara batil, yang dilarang keras dalam prinsip perlindungan harta (Hifdz al-Maal)."
  },
   {
    "id": 5,
    "soal": "Akhlak kepada Allah yang paling utama yaitu meyakini bahwa Allah adalah satu-satunya Tuhan yang berhak disembah dan tidak menyekutukan-Nya. Konsep ini dikenal sebagai....",
    "opsi_a": "Syirik",
    "opsi_b": "Tauhid",
    "opsi_c": "Bid’ah",
    "opsi_d": "Khurafat",
    "jawaban": "B",
    "rationale": "Tauhid adalah inti ajaran Islam yang mengesakan Allah SWT, sedangkan syirik adalah perbuatan menyekutukan-Nya."
  },
  {
    "id": 6,
    "soal": "Di sebuah kota dengan masyarakat yang heterogen, terjadi ketegangan antara dua kelompok masyarakat akibat perbedaan budaya dan agama. Para tokoh agama dari berbagai keyakinan kemudian menginisiasi dialog dan kegiatan sosial bersama untuk mempererat hubungan antarwarga. Berdasarkan peran mereka, apa dampak positif dari keterlibatan umat beragama dalam situasi ini?",
    "opsi_a": "Meningkatkan segregasi sosial agar setiap kelompok tetap terjaga identitasnya",
    "opsi_b": "Mencegah eskalasi konflik melalui dialog dan kerja sama lintas agama",
    "opsi_c": "Menguatkan dominasi satu kelompok agama atas kelompok lainnya",
    "opsi_d": "Membatasi kebebasan individu dalam menyampaikan pendapatnya",
    "jawaban": "B",
    "rationale": "Peran tokoh agama sebagai mediator dan inisiator dialog sangat efektif untuk meredam ketegangan dalam masyarakat yang majemuk."
  },
  {
    "id": 7,
    "soal": "Dalam suatu negara, semua warga negara mendapatkan hak yang sama di depan hukum, tanpa memandang status sosial, ekonomi, atau latar belakang mereka. Hal ini mencerminkan prinsip....",
    "opsi_a": "Supremasi hukum",
    "opsi_b": "Keadilan",
    "opsi_c": "Egalitarianisme",
    "opsi_d": "Pluralisme",
    "jawaban": "C",
    "rationale": "Karena egalitarianisme menekankan prinsip kesetaraan, yaitu semua warga negara memiliki hak dan kedudukan yang sama di depan hukum tanpa memandang status sosial, ekonomi, atau latar belakang."
  },
  {
    "id": 8,
    "soal": "Seorang pemimpin di suatu organisasi selalu menganggap dirinya paling benar dan meremehkan pendapat bawahannya. Akibatnya, para anggota merasa tidak dihargai dan enggan berpartisipasi dalam diskusi. Dampak negatif dari sikap takabbur ini adalah....",
    "opsi_a": "Meningkatkan solidaritas antaranggota organisasi",
    "opsi_b": "Menumbuhkan rasa hormat dari bawahan kepada pemimpin",
    "opsi_c": "Menurunkan semangat kerja dan menghambat kerja sama dalam organisasi",
    "opsi_d": "Meningkatkan kepercayaan diri anggota dalam menyampaikan pendapat",
    "jawaban": "C",
    "rationale": "Takabbur (sombong) menciptakan lingkungan kerja yang tidak sehat karena mematikan kontribusi anggota dan merusak keharmonisan tim."
  },
   {
    "id": 9,
    "soal": "Dalam Islam, berbuat baik kepada sesama merupakan kewajiban yang dianjurkan oleh Allah SWT. Salah satu bentuk berbuat baik kepada orang lain adalah....",
    "opsi_a": "Memperlakukan orang lain dengan sopan dan menghormati mereka",
    "opsi_b": "Membantu orang lain hanya ketika kita memiliki kelebihan harta",
    "opsi_c": "Menghindari interaksi dengan orang lain agar tidak menimbulkan konflik",
    "opsi_d": "Memberikan bantuan hanya kepada orang yang seagama",
    "jawaban": "A",
    "rationale": "Berbuat baik (Ihsan) mencakup aspek akhlak mulia seperti sopan santun dan rasa hormat yang tidak dibatasi oleh status sosial atau agama."
  },
  {
    "id": 10,
    "soal": "Rizal sering mendiskusikan berbagai teori ilmiah di kampusnya. Namun, ia selalu memeriksa kebenaran informasi yang diterima dengan merujuk pada Al-Qur’an dan hadis sebelum mempercayainya. Bagaimana iman dan ilmu berkontribusi terhadap budaya akademik dalam kasus Rizal?",
    "opsi_a": "Iman membimbing seseorang untuk selalu mencari kebenaran dan tidak mudah menerima informasi tanpa analisis",
    "opsi_b": "Iman menghambat kebebasan berpikir dalam dunia akademik",
    "opsi_c": "Ilmu lebih penting dari iman dalam menganalisis suatu informasi.",
    "opsi_d": "Dalam akademik, semua informasi harus diterima tanpa mempertimbangkan aspek keimanan.",
    "jawaban": "A",
    "rationale": "Iman memberikan landasan etika dan metode tabayyun (verifikasi) dalam menghadapi informasi, sehingga menciptakan ilmuwan yang kritis namun tetap berprinsip."
  },
   {
    "id": 11,
    "soal": "Fatimah adalah seorang mahasiswa yang gigih dalam belajar. Ia selalu mengatur waktunya dengan baik, mengerjakan tugas tepat waktu, dan tidak mudah menyerah dalam menghadapi tantangan akademik. Apa prinsip etos kerja yang diterapkan Fatimah dalam mencapai kesuksesan?",
    "opsi_a": "Kerja keras dan disiplin akan membawa kesuksesan dan keberkahan",
    "opsi_b": "Kesuksesan hanya bisa diraih dengan bakat alami, bukan kerja keras.",
    "opsi_c": "Berusaha tidak penting karena rezeki sudah ditentukan tanpa perlu usaha",
    "opsi_d": "Menjadi sukses hanya ditentukan oleh keberuntungan",
    "jawaban": "A",
    "rationale": "Etos kerja dalam Islam menekankan bahwa hasil maksimal dicapai melalui kesungguhan (mujahadah) dan pengelolaan waktu yang baik."
  },
   {
    "id": 12,
    "soal": "Dalam Al-Qur’an, salah satu istilah yang digunakan untuk menyebut manusia adalah basyar. Istilah ini menunjukkan bahwa manusia memiliki....",
    "opsi_a": "Kedudukan sebagai hamba Allah yang harus beribadah",
    "opsi_b": "Kelebihan berupa akal untuk berpikir dan memahami",
    "opsi_c": "Sifat biologis dan jasmani yang sama dengan makhluk lainnya",
    "opsi_d": "Tanggung jawab sebagai pemimpin di muka bumi",
    "jawaban": "C",
    "rationale": "Istilah Basyar dalam Al-Qur'an secara spesifik merujuk pada dimensi fisik, biologis, dan lahiriah manusia seperti butuh makan dan minum."
  },
   {
    "id": 13,
    "soal": "Di sebuah desa, masyarakatnya hidup rukun, saling tolong-menolong, dan menerapkan prinsip keadilan dalam kehidupan sehari-hari. Tradisi gotong royong dan musyawarah menjadi kebiasaan yang kuat. Prinsip Islam manakah yang paling berperan dalam membentuk kehidupan sosial seperti ini?",
    "opsi_a": "Individualisme dalam ekonomi",
    "opsi_b": "Ukhuwah Islamiyah dan prinsip musyawarah",
    "opsi_c": "Kebebasan mutlak tanpa aturan",
    "opsi_d": "Paham sekuler yang memisahkan agama dan kehidupan sosial",
    "jawaban": "B",
    "rationale": "Ukhuwah (persaudaraan) mendorong tolong-menolong, sementara musyawarah memastikan keputusan diambil secara adil untuk kepentingan bersama."
  },
  {
    "id": 14,
    "soal": "Dalam Al-Qur’an, Allah SWT menyebut manusia sebagai khalifah di bumi. Dalil yang secara jelas menyatakan hal ini terdapat dalam....",
    "opsi_a": "QS. Al-Baqarah: 30",
    "opsi_b": "QS. Al-A’raf: 56",
    "opsi_c": "QS. Hud: 61",
    "opsi_d": "QS. Al-An’am: 165",
    "jawaban": "A",
    "rationale": "QS. Al-Baqarah ayat 30 menjelaskan saat Allah berfirman kepada malaikat bahwa Dia akan menciptakan 'khalifah' di muka bumi."
  },
   {
    "id": 15,
    "soal": "Ayat-ayat dalam Al-Qur'an sering kali masih bersifat global dan membutuhkan perincian lebih lanjut dari Sunnah. Contoh perincian tersebut adalah....",
    "opsi_a": "Keharaman riba yang diperkuat oleh Sunnah dengan tambahan hukuman bagi pelakunya",
    "opsi_b": "Larangan meminum khamr yang dijelaskan dalam Sunnah tentang akibat buruknya",
    "opsi_c": "Keutamaan puasa yang diperjelas oleh Sunnah dalam hal hikmah dan manfaatnya",
    "opsi_d": "Kewajiban shalat dalam Al-Qur’an yang diperinci oleh Sunnah dalam hal jumlah rakaat dan tata cara pelaksanaannya",
    "jawaban": "D",
    "rationale": "Al-Qur'an memerintahkan shalat (global), namun tata cara teknis seperti jumlah rakaat dirinci melalui praktik dan sabda Rasulullah (Sunnah)."
  },
   {
    "id": 16,
    "soal": "Salah satu peran ilmu dalam memperkokoh iman adalah memantapkan keyakinan terhadap akidah. Hal ini karena....",
    "opsi_a": "Ilmu memberikan pemahaman yang lebih rasional dan logis tentang akidah Islam.",
    "opsi_b": "Ilmu hanya membahas aspek sosial tanpa kaitan dengan keyakinan.",
    "opsi_c": "Ilmu mendorong keraguan terhadap ajaran Islam.",
    "opsi_d": "Ilmu tidak diperlukan dalam memahami keyakinan beragama.",
    "jawaban": "A",
    "rationale": "Ilmu pengetahuan membantu manusia memahami kebenaran ajaran agama melalui pendekatan logika dan bukti empiris, sehingga iman menjadi lebih kokoh."
  },
  {
    "id": 17,
    "soal": "Ilmu alam, termasuk sains dan teknologi, banyak diapresiasi dalam Al-Qur'an. Salah satu ayat yang menekankan pentingnya sains adalah....",
    "opsi_a": "Afala yandhuruna ila al-ibili kaifa khuliqat (QS. Al-Ghasyiyah: 17)",
    "opsi_b": "Wa aqimish shalata wa aatiz zakah (QS. Al-Baqarah: 43)",
    "opsi_c": "Wa mayyattaqillaha yaj‘al lahu makhraja (QS. At-Talaq: 2)",
    "opsi_d": "Inna a‘thainaka al-kauthar (QS. Al-Kautsar: 1)",
    "jawaban": "A",
    "rationale": "Ayat ini mengajak manusia untuk memperhatikan (melakukan observasi ilmiah) terhadap penciptaan unta sebagai bagian dari ilmu biologi/alam."
  },
  {
    "id": 18,
    "soal": "Bagaimana hubungan antara Al-Qur’an dan Sunnah dalam sistem hukum Islam?",
    "opsi_a": "Sunnah berdiri sendiri sebagai sumber hukum yang terpisah dari Al-Qur’an",
    "opsi_b": "Sunnah adalah penjelas, penguat, dan pelengkap hukum-hukum dalam Al-Qur’an",
    "opsi_c": "Sunnah hanya boleh digunakan ketika tidak ada hukum dalam Al-Qur’an",
    "opsi_d": "Sunnah bertentangan dengan Al-Qur’an sehingga sering kali tidak digunakan",
    "jawaban": "B",
    "rationale": "Sunnah berfungsi sebagai Bayan (penjelas) atas ayat-ayat Al-Qur'an yang masih bermakna umum atau global."
  },
  {
    "id": 19,
    "soal": "Rasulullah SAW bersabda, “Barang siapa yang menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju... ” (HR. Muslim). Kata yang tepat untuk melengkapi hadis tersebut adalah .....",
    "opsi_a": "Kesuksesan",
    "opsi_b": "Surga",
    "opsi_c": "Kesejahteraan",
    "opsi_d": "Kebahagiaan dunia",
    "jawaban": "B",
    "rationale": "Hadis lengkapnya menyatakan 'sahlallahu lahu bihi thariqan ilal jannah' (Allah mudahkan baginya jalan menuju surga)."
  },
   {
    "id": 20,
    "soal": "Di sebuah negara yang memiliki masyarakat dengan beragam latar belakang agama dan budaya, muncul perdebatan terkait penerapan hukum syariat. Sebagian masyarakat merasa bahwa hukum tersebut hanya berlaku bagi umat Islam, sementara yang lain menganggapnya dapat diterapkan secara universal. Tantangan utama dalam penerapan hukum syariat pada kasus ini adalah....",
    "opsi_a": "kurangnya pemahaman masyarakat tentang hukum syariat",
    "opsi_b": "adanya perbedaan mazhab dalam islam",
    "opsi_c": "pluralitas masyarakat yang memiliki sistem hukum berbeda",
    "opsi_d": "kurangnya sarana hukum yang memadai",
    "jawaban": "C",
    "rationale": "Dalam negara majemuk, menyelaraskan hukum agama tertentu dengan sistem hukum nasional bagi seluruh warga negara adalah tantangan sosiologis dan yuridis yang kompleks."
  },
  {
    "id": 21,
    "soal": "Dalam Islam, terdapat sunnah yang tidak diwajibkan tetapi tetap dianjurkan untuk dilakukan. Salah satu contoh sunnah ghairu muakkad adalah....",
    "opsi_a": "Salat Witir setelah salat Isya",
    "opsi_b": "Berdoa sebelum dan sesudah makan",
    "opsi_c": "Membayar zakat fitrah saat Idul Fitri",
    "opsi_d": "Menghindari makanan haram",
    "jawaban": "B",
    "rationale": "Berdoa sebelum makan adalah adab/sunnah yang baik namun tingkat penekanannya di bawah sunnah muakkad seperti shalat Witir."
  },
   {
    "id": 22,
    "soal": "Dalam Islam, seseorang yang mengamalkan ilmunya akan mendapatkan pahala dan keberkahan, karena....",
    "opsi_a": "Ilmu yang bermanfaat akan terus mengalirkan pahala meskipun seseorang telah wafat",
    "opsi_b": "Ilmu hanya penting untuk kehidupan dunia saja",
    "opsi_c": "Ilmu tidak mempengaruhi kehidupan akhirat",
    "opsi_d": "Ilmu hanya memberikan keuntungan materi",
    "jawaban": "A",
    "rationale": "Ilmu yang bermanfaat merupakan salah satu dari tiga amalan yang pahalanya tidak terputus (amal jariyah) meskipun pemiliknya sudah meninggal dunia."
  },
  {
    "id": 23,
    "soal": "Dalam era digital saat ini, banyak orang menyalahgunakan teknologi untuk menyebarkan hoaks, ujaran kebencian, atau melakukan kejahatan siber. Seorang muslim yang memiliki iman yang kuat akan menyikapi kemajuan teknologi dengan cara....",
    "opsi_a": "Menggunakan teknologi dengan prinsip etika Islam, seperti menyebarkan kebaikan dan ilmu yang bermanfaat",
    "opsi_b": "Menghindari teknologi sama sekali agar tidak terjerumus dalam keburukan yang ada di dalamnya",
    "opsi_c": "Menggunakan teknologi dengan bebas karena Islam tidak memberikan batasan terhadap perkembangan zaman",
    "opsi_d": "Mengabaikan pengaruh teknologi karena iman seseorang tidak bergantung pada lingkungan digital",
    "jawaban": "A",
    "rationale": "Muslim harus menjadi agen kebaikan di dunia digital dengan menerapkan prinsip akhlak dan kejujuran dalam berinternet."
  },
  {
    "id": 24,
    "soal": "Istilah 'agama' dalam bahasa Inggris dikenal dengan istilah....",
    "opsi_a": "Religion",
    "opsi_b": "Ad-Deen",
    "opsi_c": "Faith",
    "opsi_d": "Spiritual",
    "jawaban": "A",
    "rationale": "Secara bahasa, padanan kata 'agama' dalam bahasa Inggris adalah 'Religion'."
  },
  {
    "id": 25,
    "soal": "Dalam hukum Islam, setiap individu harus mendapatkan haknya secara adil, tanpa membeda-bedakan status sosial, ras, atau agama. Prinsip ini dikenal sebagai....",
    "opsi_a": "Prinsip keadilan",
    "opsi_b": "Prinsip ta’awun",
    "opsi_c": "Prinsip tasamuh",
    "opsi_d": "Prinsip tauhid",
    "jawaban": "A",
    "rationale": "Keadilan (Al-'Adl) adalah memberikan hak kepada setiap orang secara proporsional tanpa melihat latar belakang primordialnya."
  },
  {
    "id": 26,
    "soal": "Islam menjamin kebebasan bagi setiap individu dalam berbagai aspek kehidupan, termasuk kebebasan beragama, berpendapat, dan berekspresi. Namun, kebebasan ini tetap dibatasi oleh....",
    "opsi_a": "Keinginan individu tanpa aturan",
    "opsi_b": "Norma dan hukum yang berlaku dalam masyarakat",
    "opsi_c": "Hak kelompok mayoritas saja",
    "opsi_d": "Kebijakan pemerintah tanpa pertimbangan rakyat",
    "jawaban": "B",
    "rationale": "Kebebasan dalam Islam bukanlah kebebasan mutlak yang tanpa batas, melainkan kebebasan yang bertanggung jawab dan menghargai hak orang lain serta hukum yang berlaku."
  },
{
   "id": 27,
  "soal": "Dalam Surah An-Nisaa’ ayat 48, Allah SWT berfirman: \n\n إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ ۚ وَمَن يُشْرِكْ بِاللَّهِ فَقَدِ افْتَرَىٰ إِثْمًا عَظِيمًا \n\n Bagaimana Sunnah Nabi menguatkan hukum dalam ayat ini?",
  "opsi_a": "Nabi menjelaskan dalam hadits bahwa dosa syirik tidak akan diampuni kecuali dengan taubat sebelum wafat.",
  "opsi_b": "Nabi membolehkan seseorang untuk menyembah selain Allah jika dalam keadaan terpaksa.",
  "opsi_c": "Nabi menjelaskan bahwa syirik adalah dosa kecil yang tidak berdampak besar bagi kehidupan seseorang.",
  "opsi_d": "Nabi menyatakan bahwa syirik hanya berlaku untuk penyembahan berhala saja.",
  "jawaban": "A",
  "rationale": "Surah An-Nisaa' ayat 48 menegaskan bahwa Allah tidak akan mengampuni dosa syirik bagi yang mati membawa dosa tersebut. Sunnah Nabi menguatkan hukum ini melalui penjelasan bahwa pintu taubat selalu terbuka bagi pelaku syirik selama nyawa belum sampai di kerongkongan (sebelum wafat)."
},
{
    "id": 28,
    "soal": "Dalam QS Luqman/31:14, Allah mengingatkan tentang perjuangan seorang ibu yang mengandung dalam keadaan lemah. Berdasarkan ayat ini, bagaimana sikap seorang anak jika ibunya meminta sesuatu yang tidak sesuai dengan syariat Islam?",
    "opsi_a": "Tetap mengikuti permintaan ibu agar tidak menyakitinya",
    "opsi_b": "Menolak dengan kasar karena tidak boleh taat dalam kemaksiatan",
    "opsi_c": "Menolak dengan baik sambil tetap menghormati dan berbuat baik kepada ibu",
    "opsi_d": "Mengikuti permintaan ibu karena bakti kepada orang tua lebih utama daripada aturan syariat",
    "jawaban": "C",
    "rationale": "Meskipun ketaatan kepada orang tua dibatasi oleh ketaatan kepada Allah, Islam mewajibkan anak untuk tetap bersikap santun dan berbuat baik (ma'ruf) kepada orang tua meskipun mereka memerintahkan kemaksiatan."
  },
  {
    "id": 29,
    "soal": "Agama yang muncul berdasarkan pemikiran manusia tanpa adanya wahyu disebut....",
    "opsi_a": "Agama Nonwahyu",
    "opsi_b": "Agama Wahyu",
    "opsi_c": "Agama Misionaris",
    "opsi_d": "Agama Universal",
    "jawaban": "A",
    "rationale": "Agama Nonwahyu atau Agama Budaya (Ardhi) adalah agama yang tumbuh dari pemikiran, kebudayaan, dan filsafat manusia, bukan diturunkan melalui wahyu Tuhan kepada utusan-Nya."
  },
   {
    "id": 30,
    "soal": "Dalam Islam, segala sesuatu yang ada di dunia ini merupakan ciptaan Allah, termasuk ilmu dan teknologi. Bagaimana pandangan Islam terhadap teknologi dalam konteks ini?",
    "opsi_a": "teknologi adalah hasil akal manusia tanpa kaitan dengan agama.",
    "opsi_b": "teknologi adalah anugerah allah yang harus dimanfaatkan dengan bijak.",
    "opsi_c": "islam tidak membahas masalah teknologi karena bukan bagian dari ibadah.",
    "opsi_d": "semakin canggih teknologi, semakin jauh manusia dari ajaran islam.",
    "jawaban": "B",
    "rationale": "Islam memandang akal dan teknologi sebagai karunia Allah yang harus digunakan untuk kemaslahatan umat manusia dan sebagai sarana untuk mendekatkan diri kepada-Nya melalui pengabdian."
  },
   {
    "id": 31,
    "soal": "Dibawah ini adalah beberapa contoh perbuatan yang sering dilakukan dalam kehidupan sehari-hari: <br>Manakah yang termasuk amal shalih?</br> <br>1) Membantu orang tua menyelesaikan pekekerjaan rumah <br>2) Membantu teman dalam kesulitan tanpa mengharapkan imbalan</br> <br>3) Diskusi bersama dalam ujian</br><br>Berikut ini adalah contoh penerapan moral dan akhlak dalam hubungan dengan keluarga, kecuali....</br>",
    "opsi_a": "Menghormati dan menaati orang tua",
    "opsi_b": "Membantu saudara yang sedang mengalami kesulitan",
    "opsi_c": "Berperilaku baik hanya kepada teman yang sepaham",
    "opsi_d": "Menyayangi adik dan memperlakukan dengan baik",
    "jawaban": "C",
    "rationale": "Pilihan C merujuk pada hubungan pertemanan yang bersifat eksklusif, bukan merupakan lingkup akhlak di dalam internal keluarga."
  },
  {
    "id": 32,
    "soal": "Pernyataan yang benar terkait pentingnya kejujuran dalam belajar adalah....<br>1) Laporan harus berdasarkan hasil eksperimen yang sesungguhnya,</br><br>2) Jika hasil eksperimen tidak sesuai harapan, lebih baik mengubah data agar terlihat baik.</br><br>3) Memalsukan data eksperimen dapat merugikan perkembangan ilmu pengetahuan.</br><br>Di era modern, banyak orang yang mulai memisahkan agama dari kehidupan sehari-hari. Mereka menganggap bahwa agama hanya urusan pribadi dan tidak relevan dalam urusan sosial, politik, maupun ekonomi. Fenomena ini merupakan tantangan dalam pembinaan iman yang dikenal sebagai....</br>",
    "opsi_a": "Pluralisme dan relativisme",
    "opsi_b": "Sekularisme",
    "opsi_c": "Materialisme",
    "opsi_d": "Radikalisme",
    "jawaban": "B",
    "rationale": "Sekularisme adalah paham yang memisahkan otoritas agama dari urusan publik (politik, ekonomi, sosial) dan membatasi agama hanya pada ranah pribadi/privat."
  },
  {
    "id": 33,
    "soal": "Manusia dalam penciptaannya mengalami proses perubahan dari saripati tanah menjadi air mani yang disimpan dalam tempat yang kokoh. Hal ini dijelaskan dalam....",
    "opsi_a": "QS Al-Mu’minuun (23): 12",
    "opsi_b": "QS Al-Mu’minuun (23): 13",
    "opsi_c": "QS Al-Mu’minuun (23): 14",
    "opsi_d": "QS At-Tiin (95): 4",
    "jawaban": "B",
    "rationale": "Jika QS Al-Mu'minuun: 12 membahas saripati tanah, maka ayat 13 secara spesifik menjelaskan tahap 'nuthfah' (air mani) yang diletakkan dalam tempat yang kokoh (rahim)."
  },
   {
    "id": 34,
    "soal": "Dalam suatu komunitas masyarakat, bantuan sosial hanya diberikan kepada kelompok tertentu berdasarkan kedekatan dengan pejabat setempat, sementara masyarakat lain yang lebih membutuhkan tidak mendapatkan bantuan. Apa dampak utama dari ketidakadilan ini terhadap masyarakat?",
    "opsi_a": "Meningkatkan solidaritas antar warga yang tidak mendapatkan bantuan",
    "opsi_b": "Menimbulkan kecemburuan sosial dan mengurangi rasa persatuan",
    "opsi_c": "Memotivasi warga untuk lebih dekat dengan pejabat pemerintah",
    "opsi_d": "Menjadikan masyarakat lebih mandiri dan tidak bergantung pada bantuan",
    "jawaban": "B",
    "rationale": "Ketidakadilan dalam distribusi sumber daya memicu fragmentasi sosial, konflik horizontal, dan hilangnya kepercayaan masyarakat terhadap institusi formal."
  },
   {
    "id": 35,
    "soal": "Ahmad adalah seorang pedagang yang selalu jujur dalam menjual dagangannya. Ia tidak pernah menipu timbangan atau menaikkan harga secara tidak wajar. Ia meyakini bahwa semua perbuatannya akan dipertanggungjawabkan di hadapan Allah pada hari akhir. Sikap Ahmad mencerminkan bahwa keimanan kepada hari akhir berpengaruh terhadap....",
    "opsi_a": "Kedisiplinan dalam bekerja",
    "opsi_b": "Sikap toleransi terhadap sesama",
    "opsi_c": "Kemauan untuk bersedekah",
    "opsi_d": "Kejujuran dalam bermuamalah",
    "jawaban": "D",
    "rationale": "Keimanan pada hari pembalasan menciptakan rasa takut untuk berbuat curang (self-control) dalam urusan ekonomi atau muamalah."
  },
  {
    "id": 36,
    "soal": "Seorang pemimpin yang memiliki sifat shidiq akan selalu mengutamakan kebenaran dalam setiap kebijakan yang dibuat. Dalam konteks politik modern, bagaimana penerapan sifat ini dapat menghadapi tantangan realitas politik yang penuh dengan kepentingan dan diplomasi?",
    "opsi_a": "dengan memastikan setiap janji politik yang disampaikan selalu dapat direalisasikan tanpa kompromi",
    "opsi_b": "dengan tetap berkata jujur meskipun dapat menurunkan popularitas dan menghadapi tekanan politik",
    "opsi_c": "dengan menyesuaikan kebenaran sesuai dengan kepentingan politik yang lebih besar",
    "opsi_d": "dengan menutupi fakta tertentu demi menjaga stabilitas pemerintahan",
    "jawaban": "B",
    "rationale": "Sifat Shidiq (benar/jujur) menguji integritas seorang pemimpin untuk tetap berpegang pada fakta dan kebenaran moral di atas kepentingan citra atau popularitas semata."
  },
  {
    "id": 37,
    "soal": "Salah satu faktor yang menyebabkan kesulitan dalam penerapan politik Islam di era modern adalah kurangnya pemahaman umat tentang prinsip-prinsip politik dalam Islam. Hal ini berakibat pada....",
    "opsi_a": "Pengabaian nilai-nilai Islam dalam kebijakan publik",
    "opsi_b": "Meningkatnya partisipasi politik umat Islam",
    "opsi_c": "Percepatan penerapan hukum Islam di negara-negara Muslim",
    "opsi_d": "Hilangnya peran negara dalam urusan agama",
    "jawaban": "A",
    "rationale": "Kurangnya pemahaman terhadap prinsip politik Islam (seperti amanah dan keadilan) mengakibatkan nilai-nilai tersebut tidak terinternalisasi dalam kebijakan publik."
  },
   {
    "id": 38,
    "soal": "Seseorang yang yakin bahwa setiap tantangan dapat dihadapi dengan usaha dan doa yang sungguh-sungguh menunjukkan sikap....",
    "opsi_a": "Pesimis",
    "opsi_b": "Optimis dalam menghadapi masa depan",
    "opsi_c": "Sombong",
    "opsi_d": "Putus asa",
    "jawaban": "B",
    "rationale": "Sikap optimis dalam Islam adalah keyakinan akan pertolongan Allah melalui perpaduan ikhtiar (usaha) dan doa."
  },
   {
    "id": 39,
    "soal": "Sekularisme dalam politik dan kehidupan sosial menekankan pemisahan agama dari kehidupan publik. Dalam Islam, prinsip yang bertentangan dengan sekularisme adalah",
    "opsi_a": "Islam mengatur seluruh aspek kehidupan, termasuk sosial dan politik",
    "opsi_b": "Agama hanya mengatur ibadah dan hubungan manusia dengan Tuhan",
    "opsi_c": "Setiap individu bebas menjalankan agamanya tanpa aturan tambahan",
    "opsi_d": "Negara harus bersikap netral terhadap semua agama",
    "jawaban": "A",
    "rationale": "Islam bersifat komprehensif (syamil), yang berarti aturan agama mencakup urusan privat maupun publik/politik."
  },
   {
    "id": 40,
    "soal": "Dalam pertemuan RT untuk menentukan pembangunan fasilitas umum, beberapa peserta lebih mengutamakan kepentingan pribadi dibanding kepentingan bersama. Apa tantangan yang muncul dalam musyawarah ini?",
    "opsi_a": "Tidak adanya kesepakatan bersama",
    "opsi_b": "Munculnya kepentingan pribadi dalam musyawarah",
    "opsi_c": "Musyawarah selalu berujung pada konflik",
    "opsi_d": "Keputusan yang diambil tidak sah secara hukum",
    "jawaban": "B",
    "rationale": "Inti dari musyawarah adalah mencapai mufakat untuk maslahat (kepentingan) bersama. Ketika ego atau kepentingan pribadi mendominasi, proses pengambilan keputusan menjadi terhambat dan tidak objektif."
  },
   {
    "id": 41,
    "soal": "Kepercayaan kepada banyak dewa, di mana setiap dewa memiliki peran tertentu dalam kehidupan manusia, disebut....",
    "opsi_a": "Politeisme",
    "opsi_b": "Monoteisme",
    "opsi_c": "Deisme",
    "opsi_d": "Panteisme",
    "jawaban": "A",
    "rationale": "Politeisme berasal dari kata 'poly' (banyak) dan 'theos' (tuhan/dewa). Ini adalah sistem kepercayaan yang mengakui keberadaan lebih dari satu Tuhan."
  },
    {
    "id": 42,
    "soal": "Menurut Al-Qur’an, persatuan dan persaudaraan merupakan kunci dalam membangun bangsa yang kuat dan harmonis. Prinsip ini ditekankan dalam ayat:",
    "opsi_a": "(QS. Ali Imran: 103).",
    "opsi_b": "(QS. At-Talaq: 2).",
    "opsi_c": "(QS. Al-Ankabut: 45).",
    "opsi_d": "(QS. Al-Kafirun: 1-2).",
    "jawaban": "A",
    "rationale": "QS. Ali Imran: 103 secara eksplisit memerintahkan umat manusia untuk berpegang teguh pada tali (agama) Allah dan melarang untuk bercerai-berai."
  },
  {
    "id": 43,
    "soal": "Allah menciptakan sesuatu pada kelazimannya melalui periode tertentu secara bertahap dan berproses. Contoh dari penciptaan ini adalah....",
    "opsi_a": "Penciptaan langit dan bumi dalam enam masa",
    "opsi_b": "Mukjizat Nabi Musa membelah laut",
    "opsi_c": "Mukjizat Nabi Isa menghidupkan orang mati",
    "opsi_d": "Peristiwa Isra Mi’raj",
    "jawaban": "A",
    "rationale": "Penciptaan langit dan bumi dalam 'enam masa' menunjukkan adanya sunnatullah yang bersifat evolutif atau bertahap, berbeda dengan mukjizat yang bersifat instan/di luar hukum alam biasa."
  },
  {
    "id": 44,
    "soal": "Keyakinan bahwa hanya Allah yang menciptakan, mengatur, dan memelihara alam semesta disebut .....",
    "opsi_a": "Tauhid Uluhiyyah",
    "opsi_b": "Tauhid Rububiyyah",
    "opsi_c": "Tauhid Asma' wa Sifat",
    "opsi_d": "Tauhid Hakimiyyah",
    "jawaban": "B",
    "rationale": "Tauhid Rububiyyah adalah mengesakan Allah dalam perbuatan-Nya, seperti menciptakan (khaliq), memberi rezeki (raziq), dan mengatur alam semesta (mudabbir)."
  },
  {
    "id": 45,
    "soal": "Berikut ini merupakan dampak positif yang ditimbulkan oleh kerukunan antar umat beragama tersebut adlah....<br> 1) Terciptanya suasana aman dan damai dalam kehidupan bermasyarakat </br> <br> 2) Terlambatnya komunikasi antar kelompok karena perbedaan budaya</br> <br> 3) Terwujudnya kerja sama lintas agama dalam kegiatan kemanusiaan</br> <br>Seorang gubernur dikenal sebagai pemimpin yang jujur dan selalu menepati janji kampanyenya. Ia transparan dalam pengelolaan anggaran dan tidak terlibat dalam kasus korupsi. Apa dampak utama dari integritas pemimpin ini terhadap masyarakat?</br>",
    "opsi_a": "mengharuskan semua pejabat pemerintah memiliki standar moral yang sama",
    "opsi_b": "membuat oposisi politik kehilangan peluang untuk mengkritik pemerintah",
    "opsi_c": "menghilangkan sepenuhnya praktik korupsi dalam birokrasi pemerintahan",
    "opsi_d": "meningkatkan kepercayaan publik terhadap pemerintah dan kebijakan yang diterapkan",
    "jawaban": "D",
    "rationale": "Integritas pemimpin (shidiq dan amanah) secara sosiologis akan membangun legitimasi dan 'public trust'. Kepercayaan ini memudahkan pemerintah dalam menjalankan program kerja karena didukung oleh rakyat."
  },
  {
    "id": 46,
    "soal": "Sebagai bagian dari masyarakat, setiap individu memiliki kewajiban tertentu. Berikut beberapa contoh tanggung jawab tersebut:<br>Manakah pernyataan yang benar tentang tanggung jawab individu dalam masyarakat?</br><br>1)	Tidak mau berpartisipasi dalam kegiatan masyarakat karena bukan urusannya.</br><br>2)	Menghormati aturan dan norma yang berlaku di masyarakat.</br><br>3)	Berkontribusi dalam kegiatan sosial dan gotong royong..</br><br>Perhatikan pernyataan berikut:</br><br>Pernyataan yang menunjukkan peran fitrah dalam memahami ajaran Islam adalah....</br><br>1)	Setiap manusia sejak lahir memiliki kecenderungan untuk mengenal dan mengakui keberadaan Allah</br><br>2)	Fitrah manusia selalu condong pada kebaikan dan kebenaran.</br><br>3)	Keimanan seseorang sepenuhnya dipengaruhi oleh faktor eksternal tanpa adanya peran fitrah.</br><br>Proses penyebaran Islam ke berbagai wilayah turut memengaruhi perkembangan ilmu pengetahuan. Salah satu faktor utama yang menyebabkan ilmu berkembang pesat dalam peradaban Islam adalah....</br>",
    "opsi_a": "Penyebaran Islam yang melibatkan interaksi dengan berbagai peradaban lain",
    "opsi_b": "Larangan umat Islam untuk berinteraksi dengan non-Muslim",
    "opsi_c": "Pembatasan terhadap ilmu-ilmu yang berasal dari Yunani dan Persia",
    "opsi_d": "Fokus utama umat Islam hanya pada ilmu keagamaan tanpa memperhatikan ilmu dunia",
    "jawaban": "A",
    "rationale": "Sifat Islam yang terbuka terhadap hikmah (ilmu) dari mana saja membuat umat Islam melakukan asimilasi dan translasi besar-besaran terhadap karya ilmuwan luar (Yunani, India, Persia)."
  },
   {
    "id": 47,
    "soal": "Seorang ilmuwan mampu menemukan vaksin untuk mengobati suatu penyakit setelah melalui penelitian yang panjang, sedangkan hewan tidak dapat melakukan hal yang sama. Kemampuan manusia dalam menemukan solusi terhadap permasalahan kesehatan menunjukkan bahwa....",
    "opsi_a": "Akal manusia memungkinkan mereka berpikir rasional dan menyelesaikan masalah",
    "opsi_b": "Hewan sebenarnya juga dapat melakukan penelitian ilmiah jika dilatih dengan baik",
    "opsi_c": "Manusia dan Hewan memiliki cara berpikir yang sama dalam menghadapi masalah",
    "opsi_d": "Penemuan vaksin tidak ada hubungannya dengan akal manusia",
    "jawaban": "A",
    "rationale": "Manusia dikaruniai akal untuk menuntut ilmu (Thalabul 'Ilmi) dan melakukan observasi terhadap alam. Hal inilah yang membedakan manusia dengan hewan, di mana akal digunakan untuk memecahkan masalah kompleks bagi kemaslahatan umat."
  },
  {
    "id": 48,
    "soal": "Dalam sebuah sekolah negeri, terdapat siswa dari berbagai latar belakang agama. Beberapa siswa merasa enggan untuk bekerja sama dalam kelompok tugas karena perbedaan keyakinan. Akibatnya, suasana belajar menjadi kurang kondusif. Bagaimana cara terbaik untuk mengatasi masalah ini?",
    "opsi_a": "Memisahkan siswa berdasarkan agama agar mereka merasa lebih nyaman.",
    "opsi_b": "Mengadakan program kerja sama lintas agama yang menekankan nilai toleransi dan kebersamaan.",
    "opsi_c": "Memaksa siswa mengikuti pelajaran agama di luar keyakinan mereka agar memahami satu sama lain.",
    "opsi_d": "Membiarkan mereka tetap dalam kondisi terpisah tanpa ada intervensi dari guru atau sekolah..",
    "jawaban": "B",
    "rationale": "Pendidikan inklusif bertujuan membangun moderasi beragama. Melalui program kerja sama lintas agama, siswa diajak untuk melihat persamaan dalam kemanusiaan dan nilai-nilai bersama guna menciptakan suasana belajar yang harmonis."
  },
   {
    "id": 49,
    "soal": "Islam mengajarkan bahwa setiap manusia berhak mendapatkan perlindungan atas kehormatannya. Salah satu bentuk pelanggaran hak ini yang dilarang dalam Islam adalah....",
    "opsi_a": "Menyampaikan kritik terhadap kebijakan pemerintah",
    "opsi_b": "Menghina atau menuduh seseorang tanpa bukti (qadzaf)",
    "opsi_c": "Menyampaikan kebenaran meskipun menyakitkan",
    "opsi_d": "Menjauhi pergaulan dengan orang yang berbeda keyakinan",
    "jawaban": "B",
    "rationale": "Islam sangat melindungi kehormatan individu (*hifdz al-'irdh*). Qadzaf (menuduh zina tanpa bukti) atau menghina orang lain merupakan pelanggaran berat yang mencederai hak atas kehormatan diri."
  },
  {
    "id": 50,
    "soal": "Seorang Muslim wajib menjalankan ibadah sebagai bentuk penghambaan kepada Allah. Salah satu dalil yang menjelaskan kewajiban ini adalah firman Allah dalam Surah Adz-Dzariyat/51:56, yang artinya: 'Dan Aku tidak menciptakan jin dan manusia melainkan supaya mereka menyembah-Ku.' Dari ayat tersebut, dapat disimpulkan bahwa tujuan utama penciptaan manusia adalah....",
    "opsi_a": "Menjalin hubungan baik dengan sesama manusia",
    "opsi_b": "Memenuhi kebutuhan duniawi secara maksimal",
    "opsi_c": "Beribadah dan mengabdikan diri hanya kepada Allah",
    "opsi_d": "Menjaga keseimbangan antara dunia dan akhirat",
    "jawaban": "C",
    "rationale": "Ayat tersebut menegaskan konsep dasar tauhid dan penghambaan, di mana eksistensi manusia di dunia secara esensial adalah untuk beribadah dan tunduk sepenuhnya kepada kehendak Allah SWT."
  },
  {
    "id": 51,
    "soal": "Sebuah lembaga keagamaan mendirikan sekolah gratis bagi anak-anak kurang mampu. Dalam jangka panjang, apa dampak positif yang dapat ditimbulkan dari upaya ini?",
    "opsi_a": "Meningkatkan angka putus sekolah di daerah tersebut",
    "opsi_b": "Mengurangi kesempatan bagi anak-anak non-agama untuk belajar",
    "opsi_c": "Membantu meningkatkan kualitas sumber daya manusia di masyarakat",
    "opsi_d": "Membatasi pendidikan hanya untuk kelompok agama tertentu",
    "jawaban": "C",
    "rationale": "Pemberian akses pendidikan gratis membantu memutus rantai kemiskinan dan meningkatkan intelektualitas serta keterampilan warga, yang pada akhirnya menaikkan standar kualitas sumber daya manusia (SDM) nasional."
  },
  {
    "id": 52,
    "soal": "Sebuah negara memastikan bahwa hukum berlaku bagi semua warga, termasuk pejabat negara dan masyarakat umum, tanpa pengecualian. Prinsip yang sedang diterapkan adalah....",
    "opsi_a": "Persamaan",
    "opsi_b": "Pengawasan sosial",
    "opsi_c": "Supremasi hukum",
    "opsi_d": "Pluralisme",
    "jawaban": "C",
    "rationale": "Supremasi hukum (*rule of law*) adalah prinsip di mana hukum memiliki kedudukan tertinggi dan berlaku adil bagi semua orang tanpa melihat status jabatan atau kedudukan sosial."
  },
  {
    "id": 53,
    "soal": "Dalam suatu komunitas, terdapat seseorang yang selalu merasa iri terhadap kesuksesan orang lain. Ia sering menyebarkan fitnah untuk menjatuhkan teman-temannya. Jika perilaku ini terus berlanjut, dampak negatif yang dapat timbul dalam kehidupan sosial adalah....",
    "opsi_a": "Meningkatkan motivasi kerja sama dalam komunitas",
    "opsi_b": "Menciptakan suasana kerja yang harmonis dan penuh kepercayaan",
    "opsi_c": "Memicu permusuhan dan mengurangi rasa saling percaya antaranggota komunitas",
    "opsi_d": "Membantu dalam membangun persaingan sehat antarindividu",
    "jawaban": "C",
    "rationale": "Sifat hasad (iri) dan fitnah merupakan penyakit hati yang merusak hubungan sosial. Hal ini memicu disintegrasi, rasa curiga, dan hilangnya rasa aman dalam berinteraksi di sebuah komunitas."
  },
   {
    "id": 54,
    "soal": "Dalam kehidupan bermasyarakat, setiap individu memiliki hak dan kewajiban yang harus dipenuhi. Contoh dari menunaikan hak dan kewajiban terhadap sesama adalah....",
    "opsi_a": "hanya menuntut hak tanpa menjalankan kewajiban",
    "opsi_b": "mengabaikan hak orang lain jika tidak ada yang mengawasi",
    "opsi_c": "membayar hutang tepat waktu dan menepati janji",
    "opsi_d": "menunda pembayaran gaji karyawan meskipun mampu membayarnya",
    "jawaban": "C",
    "rationale": "Membayar hutang dan menepati janji adalah bentuk pemenuhan hak orang lain sekaligus pelaksanaan kewajiban diri. Ini merupakan pondasi integritas dalam hubungan muamalah antarmanusia."
  },
  {
    "id": 55,
    "soal": "Fatimah mendapat tugas menulis makalah, tetapi ia tergoda untuk menyalin tulisan orang lain tanpa menyebutkan sumbernya. Setelah mempertimbangkan nilai kejujuran dalam Islam, ia memutuskan untuk menulis dengan usahanya sendiri dan menyertakan sumber yang benar. Bagaimana iman dan ilmu berperan dalam membentuk budaya akademik dalam kasus Fatimah?",
    "opsi_a": "Iman mengajarkan kejujuran, sementara ilmu mengajarkan cara berpikir kritis dan bertanggung jawab.",
    "opsi_b": "Iman hanya berpengaruh pada ibadah, bukan dalam aktivitas akademik.",
    "opsi_c": "Ilmu lebih penting dari iman, sehingga cara memperoleh ilmu tidak perlu memperhatikan nilai agama.",
    "opsi_d": "Kejujuran dalam akademik tidak penting selama hasilnya baik",
    "jawaban": "A",
    "rationale": "Iman berfungsi sebagai kontrol moral (mencegah plagiarisme), sementara ilmu memberikan kerangka metodologi yang benar. Integrasi keduanya menciptakan budaya akademik yang jujur dan bermutu."
  },
   {
    "id": 56,
    "soal": "Ahmad adalah seorang pengusaha Muslim yang selalu bekerja keras dan jujur dalam usahanya. Ia tidak pernah menipu pelanggan dan selalu menjaga kualitas produknya. Akhirnya, usahanya berkembang pesat, dan ia mendapatkan banyak pelanggan setia. Bagaimana etos kerja Ahmad mendukung kesuksesannya menurut ajaran Islam?",
    "opsi_a": "dengan bekerja keras dan jujur, ia mendapat keberkahan dalam usahanya",
    "opsi_b": "kejujuran dalam bisnis tidak berpengaruh terhadap kesuksesan.",
    "opsi_c": "keberhasilan bisnis hanya ditentukan oleh modal besar, bukan kerja keras.",
    "opsi_d": "islam tidak mengatur bagaimana seseorang bekerja dalam mencari rezeki",
    "jawaban": "A",
    "rationale": "Dalam Islam, bekerja keras (*jihad ekonomi*) yang dibarengi kejujuran (*amanah*) akan mendatangkan keberkahan, yang manifestasinya adalah kepercayaan pelanggan dan keberlangsungan usaha jangka panjang."
  },
  {
    "id": 57,
    "soal": "Istilah insan dalam Al-Qur’an digunakan untuk menggambarkan manusia sebagai....",
    "opsi_a": "Makhluk yang memiliki sifat lemah dan mudah lupa",
    "opsi_b": "Makhluk yang hanya tunduk pada hawa nafsunya",
    "opsi_c": "Khalifah yang bertugas mengelola bumi dengan bijaksana",
    "opsi_d": "Hamba Allah yang sempurna tanpa kekurangan",
    "jawaban": "A",
    "rationale": "Secara etimologi, 'insan' sering dikaitkan dengan kata 'nasiya' (lupa). Al-Qur'an menggunakan istilah ini untuk menonjolkan sisi psikologis manusia yang dinamis, berakal, namun memiliki keterbatasan seperti mudah lupa dan berkeluh kesah."
  },
   {
    "id": 58,
    "soal": "Sebuah negara menerapkan hukum yang berdasarkan prinsip keadilan dan kesejahteraan bagi seluruh rakyatnya. Dalam Islam, konsep ini sejalan dengan....",
    "opsi_a": "Prinsip syura dan keadilan dalam pemerintahan",
    "opsi_b": "Kebebasan absolut dalam menentukan hukum",
    "opsi_c": "Sistem kapitalisme tanpa batas",
    "opsi_d": "Otoritarianisme tanpa partisipasi masyarakat",
    "jawaban": "A",
    "rationale": "Syura (musyawarah) dan keadilan sosial adalah fondasi utama tata kelola pemerintahan dalam Islam."
  },
  {
    "id": 59,
    "soal": "Allah SWT berfirman dalam Al-Qur’an bahwa manusia dijadikan sebagai khalifah di bumi dan diberi kelebihan di antara makhluk lainnya. Dalil yang menjelaskan hal ini adalah....",
    "opsi_a": "QS. Shad: 26",
    "opsi_b": "QS. Al-Baqarah: 30",
    "opsi_c": "QS. Al-An’am: 165",
    "opsi_d": "QS. Al-A’raf: 56",
    "jawaban": "B",
    "rationale": "Surah Al-Baqarah ayat 30 secara eksplisit menyebutkan rencana Allah menciptakan manusia sebagai khalifah di bumi."
  },
  {
    "id": 60,
    "soal": "Dalam memahami hukum-hukum Islam, Sunnah berperan memberikan penjelasan terhadap ayat-ayat Al-Qur'an. Contoh dari peran ini adalah....",
    "opsi_a": "Sunnah menguatkan larangan riba yang sudah disebutkan dalam Al-Qur’an",
    "opsi_b": "Sunnah membatasi ayat tentang kebebasan menikahi perempuan hingga empat orang saja",
    "opsi_c": "Sunnah menciptakan hukum baru yang tidak disebutkan dalam Al-Qur’an, seperti larangan memakan daging keledai jinak",
    "opsi_d": "Sunnah menjelaskan tata cara shalat lima waktu yang disebutkan secara umum dalam Al-Qur’an",
    "jawaban": "D",
    "rationale": "Al-Qur'an memerintahkan shalat (global), dan Sunnah memberikan rincian teknis (tata cara) pelaksanaannya."
  },
  {
    "id": 61,
    "soal": "Bagaimana ilmu dapat meningkatkan kualitas ibadah seorang Muslim?",
    "opsi_a": "Dengan ilmu, seorang Muslim memahami tata cara ibadah yang benar sesuai syariat.",
    "opsi_b": "Ilmu hanya berperan dalam aspek akademik, bukan dalam ibadah.",
    "opsi_c": "Ilmu mengurangi kebutuhan untuk beribadah karena manusia menjadi lebih rasional.",
    "opsi_d": "Ilmu tidak berpengaruh terhadap kualitas ibadah seseorang.",
    "jawaban": "A",
    "rationale": "Ibadah yang diterima adalah yang memenuhi syarat dan rukunnya, yang mana hanya bisa diketahui melalui ilmu."
  },
  {
    "id": 62,
    "soal": "Ilmu tauhid dan aqidah merupakan salah satu ilmu yang sangat diapresiasi dalam Al-Qur’an karena....",
    "opsi_a": "mengajarkan tentang keesaan Allah dan dasar keimanan",
    "opsi_b": "membantu manusia dalam memahami fenomena alam",
    "opsi_c": "mengembangkan keterampilan dalam bidang medis",
    "opsi_d": "menjelaskan hukum-hukum sosial dalam kehidupan",
    "jawaban": "A",
    "rationale": "Tauhid adalah akar dari seluruh ajaran Islam; tanpa tauhid yang benar, amalan lainnya tidak memiliki fondasi."
  },
  {
    "id": 63,
    "soal": "Dalam banyak hal, Sunnah Nabi SAW berperan sebagai penjelas terhadap hukum yang ada dalam Al-Qur’an. Salah satu contoh peran Sunnah dalam memperjelas isi Al-Qur’an adalah....",
    "opsi_a": "sunnah menggantikan hukum yang sudah disebutkan dalam Al-Qur’an",
    "opsi_b": "sunnah menafsirkan ayat-ayat yang bersifat umum dalam Al-Qur’an",
    "opsi_c": "sunnah hanya berlaku untuk masa hidup Nabi SAW",
    "opsi_d": "sunnah bertentangan dengan hukum yang ada dalam Al-Qur’an",
    "jawaban": "B",
    "rationale": "Peran ini disebut sebagai Bayan At-Tafsir (menjelaskan ayat-ayat yang masih bermakna umum)."
  },
  {
    "id": 64,
    "soal": "Mengapa menuntut ilmu dalam Islam dianggap sebagai ibadah?",
    "opsi_a": "Karena ilmu dapat meningkatkan status sosial seseorang",
    "opsi_b": "Karena ilmu dapat menjadikan seseorang lebih kaya",
    "opsi_c": "Karena ilmu digunakan untuk mendekatkan diri kepada Allah SWT",
    "opsi_d": "Karena ilmu dapat membuat seseorang lebih dihormati",
    "jawaban": "C",
    "rationale": "Menuntut ilmu adalah jalan untuk mengenal Pencipta dan menjalankan perintah-Nya dengan lebih baik."
  },
  {
    "id": 65,
    "soal": "Dalam suatu daerah, pemerintah ingin menerapkan hukum syariat, tetapi terjadi perdebatan di kalangan umat Islam sendiri karena adanya perbedaan pandangan fiqih antara mazhab Hanafi, Maliki, Syafi’i, dan Hanbali. Tantangan yang dihadapi dalam kasus ini adalah....",
    "opsi_a": "Kurangnya pemimpin yang tegas dalam mengambil keputusan",
    "opsi_b": "Perbedaan interpretasi dalam hukum Islam berdasarkan mazhab yang berbeda",
    "opsi_c": "Tidak adanya dukungan dari masyarakat untuk penerapan hukum syariat",
    "opsi_d": "Kurangnya sarana dan infrastruktur untuk menjalankan hukum syariat",
    "jawaban": "B",
    "rationale": "Keberagaman fiqih merupakan tantangan dalam standarisasi hukum formal di suatu negara Muslim."
  },
  {
    "id": 66,
    "soal": "Dalam Islam, terdapat ibadah sunnah yang sangat dianjurkan karena memiliki keutamaan besar. Salah satu contoh sunnah muakkad dalam kehidupan sehari-hari adalah....",
    "opsi_a": "Salat Tahajud ketika sedang memiliki keinginan tertentu",
    "opsi_b": "Salat Rawatib sebelum dan sesudah salat wajib",
    "opsi_c": "Membaca Al-Qur'an hanya pada bulan Ramadhan",
    "opsi_d": "Berzikir hanya ketika menghadapi kesulitan",
    "jawaban": "B",
    "rationale": "Salat Rawatib (seperti 2 rakaat sebelum Subuh) dikategorikan sebagai Sunnah Muakkad (sangat dianjurkan)."
  },
  {
    "id": 67,
    "soal": "Ilmu yang diamalkan dapat membantu seseorang dalam mengembangkan potensi diri, karena....",
    "opsi_a": "Ilmu membuka peluang untuk memperbaiki kualitas hidup dan keterampilan",
    "opsi_b": "Ilmu hanya bermanfaat bagi mereka yang cerdas saja",
    "opsi_c": "Ilmu hanya penting bagi para akademisi dan ilmuwan",
    "opsi_d": "Ilmu tidak berpengaruh terhadap perkembangan diri seseorang",
    "jawaban": "A",
    "rationale": "Amalan dari ilmu menghasilkan keahlian dan karakter yang meningkatkan kualitas diri manusia."
  },
  {
    "id": 68,
    "soal": "Seorang akuntan muslim menemukan adanya kecurangan dalam laporan keuangan perusahaannya yang dapat merugikan banyak orang. Atasannya meminta agar ia tidak melaporkan hal tersebut demi menjaga reputasi perusahaan. Sebagai seorang yang beriman, tindakan yang paling tepat menurut prinsip Islam adalah....",
    "opsi_a": "mengikuti perintah atasan untuk menghindari konflik dan menjaga loyalitas",
    "opsi_b": "melaporkan kecurangan tersebut meskipun berisiko kehilangan pekerjaannya",
    "opsi_c": "mencari kompromi dengan atasan agar laporan tetap diperbaiki tanpa harus dilaporkan",
    "opsi_d": "mengabaikan masalah tersebut karena bukan tanggung jawab pribadinya",
    "jawaban": "B",
    "rationale": "Kewajiban menegakkan kejujuran dan mencegah kemungkaran (amar ma'ruf nahi munkar) lebih utama daripada kepatuhan yang salah pada atasan."
  },
  {
    "id": 69,
    "soal": "Kata 'agama' dalam bahasa Sanskerta memiliki makna....",
    "opsi_a": "tidak kacau dan jalan",
    "opsi_b": "ketundukan dan kepatuhan",
    "opsi_c": "aturan dan kepercayaan",
    "opsi_d": "perjanjian dan kesepakatan",
    "jawaban": "A",
    "rationale": "Secara etimologi, 'A' berarti tidak dan 'Gama' berarti kacau/cerai-berai. Agama dimaksudkan agar kehidupan menjadi teratur."
  },
  {
    "id": 70,
    "soal": "Hukum Islam berlandaskan pada prinsip bahwa Allah adalah satu-satunya sumber hukum dan segala perintah serta larangan harus merujuk kepada-Nya. Prinsip ini dikenal dengan istilah....",
    "opsi_a": "prinsip al-hurriyah",
    "opsi_b": "prinsip musawah",
    "opsi_c": "prinsip tauhid",
    "opsi_d": "prinsip tasamuh",
    "jawaban": "C",
    "rationale": "Prinsip Tauhid dalam hukum Islam menegaskan kekuasaan mutlak Allah sebagai pembuat hukum tertinggi."
  },
  {
    "id": 71,
    "soal": "Dalam sistem pemerintahan Islam, rakyat memiliki hak untuk memilih pemimpin mereka dan memberikan masukan terhadap kebijakan yang dibuat. Dalam sejarah Islam, prinsip ini diterapkan ketika....",
    "opsi_a": "Rasulullah SAW menetapkan Abu Bakar sebagai penggantinya sebelum wafat",
    "opsi_b": "Khalifah Umar bin Khattab memilih penggantinya secara otoriter",
    "opsi_c": "Khalifah Abu Bakar dipilih melalui musyawarah di Saqifah Bani Sa'idah",
    "opsi_d": "Bani Umayyah menerapkan sistem monarki turun-temurun",
    "jawaban": "C",
    "rationale": "Musyawarah di Saqifah merupakan contoh awal penggunaan hak suara dan diskusi komunitas dalam memilih pemimpin pasca-kenabian."
  },
  {
  "id": 72,
  "soal": "Dalam Surah Al-Baqarah ayat 43, Allah SWT berfirman: وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ. Bagaimana Sunnah Nabi menguatkan perintah dalam ayat tersebut?",
  "opsi_a": "Nabi menjelaskan tata cara shalat dan zakat secara rinci dalam hadits-haditsnya.",
  "opsi_b": "Nabi menambah jumlah shalat wajib menjadi tujuh kali sehari.",
  "opsi_c": "Nabi menghapus kewajiban zakat bagi orang yang miskin.",
  "opsi_d": "Nabi menyatakan bahwa shalat dan zakat cukup dikerjakan sekali seumur hidup.",
  "jawaban": "A",
  "rationale": "Ayat Al-Qur'an tersebut bersifat global (mujmal). Sunnah Nabi berfungsi sebagai Bayan At-Tafsir, yaitu memberikan rincian teknis mengenai tata cara pelaksanaan shalat dan perhitungan zakat yang tidak disebutkan secara mendetail di dalam Al-Qur'an."
},
   {
  "id": 73,
  "soal": "Di bawah ini adalah beberapa contoh perbuatan yang sering dilakukan dalam kehidupan sehari-hari: <br>1) Membantu orang tua menyelesaikan pekerjaan rumah</br><br>2) Berinfak kepada fakir miskin</br><br>3) Membantu teman dalam kesulitan tanpa mengharapkan imbalan</br><br>Salah satu bentuk hubungan moral dan akhlak seorang Muslim dengan Allah (Hablum Minallah) adalah....",
  "opsi_a": "Melaksanakan ibadah dengan ikhlas dan penuh ketaatan",
  "opsi_b": "Menjalin hubungan baik dengan sesama manusia",
  "opsi_c": "Menghormati orang yang lebih tua dan menyayangi yang lebih muda",
  "opsi_d": "Menjaga keseimbangan ekosistem dan lingkungan",
  "jawaban": "A",
  "rationale": "Meskipun poin 1, 2, dan 3 adalah amal shalih dalam hubungan antarmanusia (Hablum Minannas), pertanyaan inti meminta bentuk hubungan moral dengan Allah. Melaksanakan ibadah dengan ikhlas dan taat merupakan perwujudan langsung dari akhlak seorang hamba kepada Penciptanya."
},
  {
    "id": 74,
    "soal": "QS An-Nisaa’/4:36 menjelaskan tentang kewajiban menyembah Allah dan berbuat baik kepada orang tua. Jika seseorang selalu beribadah kepada Allah tetapi berkata kasar kepada orang tuanya, maka bagaimana status ibadahnya menurut ayat ini?",
    "opsi_a": "tetap diterima karena ibadah adalah hubungan langsung dengan Allah",
    "opsi_b": "tidak sempurna karena perbuatan baik kepada orang tua adalah perintah utama setelah menyembah Allah",
    "opsi_c": "sah tetapi tidak mendapat pahala karena kurangnya adab kepada orang tua",
    "opsi_d": "ibadahnya batal dan harus diulang karena menyakiti orang tua adalah dosa besar",
    "jawaban": "B",
    "rationale": "Dalam QS. An-Nisa: 36, perintah menyembah Allah disandingkan langsung dengan kewajiban berbuat baik kepada orang tua (ihsan). Ketidakseimbangan antara hubungan dengan Allah (Hablum Minallah) dan hubungan dengan orang tua (Hablum Minannas) membuat kualitas keberagamaan seseorang tidak sempurna."
  },
  {
    "id": 75,
    "soal": "Agama yang bersumber dari wahyu Allah dan disampaikan kepada manusia melalui rasul disebut....",
    "opsi_a": "Agama Wahyu",
    "opsi_b": "Agama Nonwahyu",
    "opsi_c": "Agama Misionaris",
    "opsi_d": "Agama Rasial",
    "jawaban": "A",
    "rationale": "Agama Wahyu (Samawi) adalah agama yang diturunkan langsung oleh Allah SWT melalui perantara wahyu kepada para Nabi dan Rasul untuk disampaikan kepada umat manusia."
  },
  {
    "id": 76,
    "soal": "Salah satu manfaat besar teknologi adalah mendukung umat Islam dalam menjalankan ibadah. Contoh penggunaan teknologi yang benar dalam ibadah adalah....",
    "opsi_a": "Menggunakan media sosial untuk menyebarkan segala hal tanpa verifikasi.",
    "opsi_b": "Mengandalkan teknologi sepenuhnya tanpa perlu belajar ibadah secara manual.",
    "opsi_c": "Menggunakan teknologi untuk mengubah tata cara ibadah agar lebih efisien.",
    "opsi_d": "Menggunakan aplikasi pengingat waktu shalat dan Al-Qur’an digital",
    "jawaban": "D",
    "rationale": "Teknologi dalam Islam berfungsi sebagai sarana pendukung (wasilah) untuk memudahkan pelaksanaan ibadah tanpa mengubah hukum atau tata cara aslinya, seperti membantu ketepatan waktu dan akses belajar Al-Qur'an."
  },
  {
    "id": 77,
    "soal": "Perhatikan beberapa perbuatan berikut:\n1) Membantu orang tua menyelesaikan pekerjaan rumah\n2) Berinfak kepada fakir miskin\n3) Membantu teman yang kesulitan tanpa imbalan\n\nKetiga poin di atas merupakan contoh amal shalih dalam hubungan sesama manusia. Adapun contoh bentuk hubungan moral dan akhlak seorang Muslim secara langsung kepada Allah (Hablum Minallah) adalah....",
    "opsi_a": "Melaksanakan ibadah dengan ikhlas dan penuh ketaatan",
    "opsi_b": "Menjalin hubungan baik dengan sesama manusia",
    "opsi_c": "Menghormati orang yang lebih tua dan menyayangi yang lebih muda",
    "opsi_d": "Menjaga keseimbangan ekosistem dan lingkungan",
    "jawaban": "A",
    "rationale": "Hubungan moral kepada Allah (Hablum Minallah) berfokus pada aspek ketaatan, keikhlasan, dan peribadatan hamba kepada Penciptanya. Opsi B dan C adalah Hablum Minannas (sesama manusia), sedangkan opsi D adalah Hablum Minal Alam (dengan alam)."
  },
   {
  "id": 78,
  "soal": "Perhatikan pernyataan berikut: <br>1) Kejujuran dalam ujian mencerminkan integritas dan kepribadian seseorang.</br><br>2) Tidak mencontek dalam ujian menunjukkan sikap tanggung jawab terhadap proses pembelajaran.</br><br>3) Jika tidak belajar, lebih baik mencontek daripada mendapatkan nilai buruk.</br><br>Di era digital, kemudahan akses informasi melalui internet dan media sosial membawa dampak besar bagi kehidupan beragama. Salah satu tantangan yang muncul adalah banyaknya berita hoaks, ajaran menyimpang, serta pengaruh budaya yang tidak sesuai dengan ajaran Islam. Tantangan ini termasuk dalam kategori....",
  "opsi_a": "Pluralisme dan relativisme",
  "opsi_b": "Sekularisme",
  "opsi_c": "Kemajuan teknologi dan media sosial",
  "opsi_d": "Materialisme dan hedonisme",
  "jawaban": "C",
  "rationale": "Pertanyaan inti menyoroti dampak negatif dari kemudahan akses informasi di internet dan media sosial, seperti hoaks dan filter informasi yang lemah. Hal ini secara langsung merupakan konsekuensi dari perkembangan teknologi komunikasi di era modern."
},
  {
    "id": 79,
    "soal": "Ayat dalam Al-Qur’an yang menjelaskan tahapan penciptaan manusia dari segumpal darah hingga menjadi makhluk yang sempurna terdapat dalam....",
    "opsi_a": "QS Al-Mu’minuun (23): 12",
    "opsi_b": "QS Al-Mu’minuun (23): 13",
    "opsi_c": "QS Al-Mu’minuun (23): 14",
    "opsi_d": "QS As-Sajdah (32): 7",
    "jawaban": "C",
    "rationale": "QS. Al-Mu'minun ayat 14 merinci fase perubahan dari nutfah, 'alaqah (segumpal darah), mudghah (segumpal daging), tulang belulang, hingga dibungkus daging menjadi makhluk sempurna."
  },
  {
    "id": 80,
    "soal": "Dalam sebuah perusahaan, seorang atasan sering memberikan promosi hanya kepada karyawan yang berasal dari daerah yang sama dengannya, meskipun ada karyawan lain yang lebih berprestasi. Bagaimana dampak dari kebijakan tidak adil ini terhadap lingkungan kerja?",
    "opsi_a": "Meningkatkan motivasi karyawan untuk bekerja lebih keras",
    "opsi_b": "Menimbulkan ketidakpuasan dan mengurangi kepercayaan karyawan",
    "opsi_c": "Mempererat hubungan sosial antar karyawan di perusahaan",
    "opsi_d": "Menjadikan suasana kerja lebih kompetitif dan profesional",
    "jawaban": "B",
    "rationale": "Ketidakadilan atau nepotisme merusak sistem meritokrasi, yang berujung pada turunnya moral, ketidakpuasan kerja, dan hilangnya kepercayaan staf terhadap manajemen."
  },
  {
    "id": 81,
    "soal": "Fadilah selalu menyisihkan sebagian penghasilannya untuk membantu fakir miskin. Ia yakin bahwa setiap kebaikan akan mendapatkan balasan di akhirat. Perilaku Fadilah mencerminkan bahwa keimanan kepada hari akhir dapat meningkatkan....",
    "opsi_a": "Sikap egois terhadap harta",
    "opsi_b": "Kepedulian sosial dan semangat berbagi",
    "opsi_c": "Rasa takut dalam berbisnis",
    "opsi_d": "Sifat kikir dalam kehidupan sehari-hari",
    "jawaban": "B",
    "rationale": "Iman kepada hari akhir menyadarkan seseorang bahwa harta adalah titipan dan investasi terbaik adalah sedekah yang pahalanya akan dipanen di akhirat kelak."
  },
  {
    "id": 82,
    "soal": "Seorang pemimpin Islam harus memiliki sifat tabligh, yaitu menyampaikan kebenaran kepada rakyatnya. Dalam era digital dan media sosial saat ini, tantangan utama dalam menerapkan tabligh adalah....",
    "opsi_a": "Menyampaikan informasi secara transparan meskipun dapat memicu perpecahan atau instabilitas politik",
    "opsi_b": "Menghindari penyebaran informasi yang dapat melemahkan citra pemerintah meskipun itu adalah kebenaran",
    "opsi_c": "Menggunakan media sosial sebagai alat propaganda untuk memperkuat kekuasaan",
    "opsi_d": "Menjaga citra pemerintah dengan hanya menyampaikan informasi yang bersifat positif",
    "jawaban": "A",
    "rationale": "Tabligh menuntut kejujuran dan transparansi. Di era digital, tantangannya adalah tetap menyampaikan kebenaran faktual secara bijak meskipun terkadang pahit atau berisiko secara politik."
  },
  {
    "id": 83,
    "soal": "Dalam konteks politik modern, penerapan prinsip-prinsip kekuasaan Islam sering menghadapi tantangan dari keberagaman sistem pemerintahan dan ideologi yang dianut oleh negara-negara di dunia. Tantangan ini dikenal sebagai....",
    "opsi_a": "sekularisasi politik",
    "opsi_b": "internal konflik di dunia islam",
    "opsi_c": "kurangnya pemahaman tentang politik islam",
    "opsi_d": "pluralitas ideologi dan sistem pemerintahan",
    "jawaban": "D",
    "rationale": "Adanya berbagai paham (seperti demokrasi liberal, sosialisme, dll) dan bentuk negara yang berbeda menjadi tantangan dalam mencari titik temu penerapan nilai politik Islam secara global."
  },
  {
    "id": 84,
    "soal": "Seorang muslim yang telah berusaha semaksimal mungkin lalu menyerahkan hasil akhirnya kepada Allah disebut memiliki sikap....",
    "opsi_a": "Tawakal",
    "opsi_b": "optimis",
    "opsi_c": "Konsisten",
    "opsi_d": "Menepati janji",
    "jawaban": "A",
    "rationale": "Tawakal adalah menyandarkan hati kepada Allah setelah melakukan usaha (ikhtiar) secara maksimal."
  },
  {
    "id": 85,
    "soal": "Fenomena globalisasi menyebabkan tersebarnya nilai-nilai Barat yang terkadang bertentangan dengan Islam. Tantangan utama dari penyebaran nilai-nilai tersebut bagi umat Islam adalah ....",
    "opsi_a": "Meningkatkan rasa ingin tahu terhadap budaya lain",
    "opsi_b": "Membuka peluang kerja sama antarbangsa",
    "opsi_c": "Potensi pergeseran moral dan gaya hidup yang bertentangan dengan ajaran Islam",
    "opsi_d": "Memperluas wawasan dan pengetahuan global",
    "jawaban": "C",
    "rationale": "Globalisasi membawa nilai liberalisme dan hedonisme yang jika tidak disaring dapat mengikis akhlak dan gaya hidup islami di masyarakat."
  },
  {
    "id": 86,
    "soal": "Dalam rapat warga membahas kebijakan lingkungan, hanya sedikit orang yang hadir dan memberikan pendapat. Bagaimana tantangan utama dalam musyawarah ini?",
    "opsi_a": "Masyarakat tidak memiliki hak untuk berpendapat",
    "opsi_b": "Kurangnya partisipasi masyarakat",
    "opsi_c": "Setiap keputusan harus berdasarkan suara mayoritas",
    "opsi_d": "Adanya kepentingan politik dalam musyawarah",
    "jawaban": "B",
    "rationale": "Musyawarah yang efektif memerlukan kehadiran dan keterlibatan aktif anggotanya; jika partisipasi rendah, hasil musyawarah mungkin tidak mewakili aspirasi bersama."
  },
  {
    "id": 87,
    "soal": "Seseorang yang mempercayai bahwa ada banyak dewa, tetapi hanya menyembah satu dewa utama, menganut paham....",
    "opsi_a": "Animisme",
    "opsi_b": "Henoteisme",
    "opsi_c": "Deisme",
    "opsi_d": "Eklektisme",
    "jawaban": "B",
    "rationale": "Henoteisme adalah paham yang mengakui adanya banyak dewa (politeisme) namun memberikan pemujaan eksklusif kepada satu dewa tertinggi."
  },
  {
    "id": 88,
    "soal": "Islam mengajarkan prinsip kebebasan yang bertanggung jawab, terutama dalam aspek keyakinan dan berpendapat. Ayat berikut yang sesuai dengan prinsip tersebut adalah ….",
    "opsi_a": "QS. Al-Baqarah: 256",
    "opsi_b": "QS. Al-Isra: 36",
    "opsi_c": "QS. Al-Kahfi: 29",
    "opsi_d": "QS. Ar-Ra’d: 11",
    "jawaban": "A",
    "rationale": "QS. Al-Baqarah ayat 256 menyatakan 'La ikraha fid-din' (tidak ada paksaan dalam agama), yang menjadi landasan kebebasan beragama dalam Islam."
  },
  {
    "id": 89,
    "soal": "Dalam Islam, diyakini bahwa segala peristiwa di alam ini diketahui dan disaksikan oleh Allah SWT. Hal ini menunjukkan bahwa Allah memiliki sifat....",
    "opsi_a": "Al-Wadud dan Al-Ghaffar",
    "opsi_b": "Al-Rahman dan Al-Rahim",
    "opsi_c": "Al-Adl dan Al-Hakim",
    "opsi_d": "Al-Basir dan Al-Khabir",
    "jawaban": "D",
    "rationale": "Al-Basir berarti Maha Melihat dan Al-Khabir berarti Maha Mengenal/Mengetahui secara detail hingga hal-hal yang tersembunyi."
  },
   {
  "id": 90,
  "soal": "Seseorang yang hanya beribadah kepada Allah tanpa menyekutukan-Nya dengan sesuatu yang lain berarti telah mengamalkan....",
  "opsi_a": "Tauhid Rububiyyah",
  "opsi_b": "Tauhid Irodah wa Qadar",
  "opsi_c": "Tauhid Uluhiyyah",
  "opsi_d": "Tauhid Mulkiyyah",
  "jawaban": "C",
  "rationale": "Tauhid Uluhiyyah adalah mengesakan Allah dalam segala bentuk perbuatan hamba (ibadah), seperti shalat, doa, dan nazar. Hal ini berbeda dengan Rububiyyah yang berfokus pada perbuatan Allah sebagai pencipta dan pengatur alam."
},
 {
    "id": 91,
    "soal": "Perhatikan pernyataan berikut:<br>1) Terbinanya kerja sama dalam pembangunan dan kegiatan sosial lintas agama</br><br>2) Meningkatnya sikap saling menghargai dan terciptanya kehidupan sosial yang harmonis</br><br>3) Berkembangnya kelompok eksklusif yang hanya bergaul dengan satu agama saja</br><br>Seorang wali kota dikenal sebagai pemimpin yang tegas terhadap korupsi dan tidak memberikan toleransi terhadap praktik suap di instansinya. Apa dampak yang paling mungkin terjadi dari sikap pemimpin ini?",
    "opsi_a": "Budaya kerja yang lebih profesional dan transparan dalam pemerintahan",
    "opsi_b": "Semua pegawai pemerintah otomatis menjadi jujur tanpa pengawasan",
    "opsi_c": "Oposisi politik tidak lagi memiliki kritik terhadap pemerintahan",
    "opsi_d": "Masyarakat tidak perlu lagi mengawasi kinerja pemerintah",
    "jawaban": "A",
    "rationale": "Kepemimpinan yang tegas terhadap korupsi menciptakan sistem meritokrasi dan integritas, yang secara langsung mendorong terciptanya budaya kerja profesional serta transparansi dalam pelayanan publik."
  },
  {
    "id": 92,
    "soal": "Seorang mahasiswa memiliki tanggung jawab terhadap diri sendiri, seperti:<br>1) Menjaga kesehatan fisik dan mental.</br><br>2) Menuntut ilmu dan meningkatkan keterampilan.</br><br>3) Mengandalkan orang lain untuk masalah pribadinya.</br><br>Islam mengajarkan manusia memiliki fitrah untuk berperilaku baik:<br>1) Manusia secara alami memiliki rasa ingin tahu tentang Tuhan.</br><br>2) Fitrah membantu membedakan baik dan buruk.</br><br>Dalam sejarah, ilmu berkembang pesat karena perintah membaca dalam ayat pertama yang diturunkan kepada Nabi Muhammad SAW, yaitu....",
    "opsi_a": "QS Al-Mu’minun: 12",
    "opsi_b": "QS Al-‘Alaq: 1-5",
    "opsi_c": "QS Al-Baqarah: 2",
    "opsi_d": "QS Al-Fatihah: 1",
    "jawaban": "B",
    "rationale": "Surah Al-'Alaq ayat 1-5 adalah wahyu pertama yang diterima Nabi Muhammad SAW di Gua Hira, yang dimulai dengan perintah 'Iqra' (bacalah), meletakkan dasar pentingnya literasi dan ilmu pengetahuan dalam Islam."
  },
  {
    "id": 93,
    "soal": "Dalam kehidupan sehari-hari, manusia dapat membedakan antara yang baik dan yang buruk berdasarkan pertimbangan moral, sementara hewan bertindak berdasarkan naluri. Contohnya, seseorang yang mencuri dapat dihukum karena mengetahui bahwa perbuatannya salah, sedangkan seekor kucing yang mencuri ikan tidak bisa dihukum. Hal ini menunjukkan bahwa....",
    "opsi_a": "Manusia dan hewan memiliki tingkat kecerdasan yang sama",
    "opsi_b": "Manusia memiliki akal yang membuatnya bertanggung jawab atas perbuatannya",
    "opsi_c": "Hewan memiliki naluri yang lebih tinggi daripada manusia",
    "opsi_d": "Akal manusia tidak berperan dalam menentukan baik dan buruk",
    "jawaban": "B",
    "rationale": "Akal merupakan pembeda utama antara manusia dan hewan. Keberadaan akal memberikan manusia kemampuan untuk membedakan benar dan salah, sehingga melahirkan konsekuensi tanggung jawab moral dan hukum."
  },
  {
    "id": 94,
    "soal": "Di sebuah desa, terdapat beragam komunitas agama yang hidup berdampingan. Namun, menjelang hari besar keagamaan, terjadi kesalahpahaman mengenai penggunaan fasilitas umum untuk ibadah dan perayaan. Apa tindakan yang paling tepat untuk menjaga toleransi dalam kasus tersebut?",
    "opsi_a": "Meminta pemerintah setempat untuk melarang perayaan hari besar keagamaan di fasilitas umum.",
    "opsi_b": "Mengedepankan dialog antarwarga dan mencari solusi bersama berdasarkan prinsip keadilan dan kesetaraan",
    "opsi_c": "Mengizinkan satu kelompok agama untuk menggunakan fasilitas umum tanpa mempertimbangkan kelompok lain.",
    "opsi_d": "Menerapkan kebijakan yang mengutamakan mayoritas tanpa memperhatikan kepentingan minoritas",
    "jawaban": "B",
    "rationale": "Dialog dan musyawarah adalah cara terbaik untuk menyelesaikan konflik sosial dalam masyarakat plural guna mencapai mufakat yang adil bagi semua pihak."
  },
  {
    "id": 95,
    "soal": "Islam sangat menekankan perlindungan terhadap hak hidup setiap manusia. Hal ini ditegaskan dalam Al-Qur'an yang menyatakan bahwa membunuh satu jiwa tanpa alasan yang dibenarkan sama dengan membunuh seluruh manusia. Ayat yang menegaskan prinsip ini adalah....",
    "opsi_a": "QS. Al-Ma'idah: 32",
    "opsi_b": "QS. Al-Baqarah: 286",
    "opsi_c": "QS. Al-Isra: 23",
    "opsi_d": "QS. Al-Kahfi: 110",
    "jawaban": "A",
    "rationale": "QS. Al-Ma'idah ayat 32 secara eksplisit menyebutkan bahwa barangsiapa membunuh seseorang bukan karena orang itu membunuh orang lain atau berbuat kerusakan di bumi, maka seakan-akan dia telah membunuh semua manusia."
  },
  {
    "id": 96,
    "soal": "Bersyukur merupakan akhlak kepada Allah yang diwujudkan dalam bentuk lisan, hati, dan perbuatan. Salah satu cara bersyukur dengan perbuatan adalah....",
    "opsi_a": "Mengucapkan 'Alhamdulillah' setelah menerima nikmat",
    "opsi_b": "Meyakini dalam hati bahwa semua nikmat berasal dari Allah",
    "opsi_c": "Menggunakan nikmat Allah sesuai dengan yang diridhai-Nya",
    "opsi_d": "Menganggap nikmat yang diperoleh merupakan hasil usaha sendiri",
    "jawaban": "C",
    "rationale": "Syukur bil arkan (dengan perbuatan) berarti mengaplikasikan atau memanfaatkan nikmat yang diberikan Allah untuk ketaatan dan hal-hal yang bermanfaat sesuai syariat."
  },
  {
    "id": 97,
    "soal": "Dalam sebuah desa, terdapat komunitas agama yang rutin mengadakan program berbagi sembako kepada warga miskin tanpa melihat latar belakang agama mereka. Apa dampak utama dari keterlibatan komunitas agama dalam kehidupan sosial ini?",
    "opsi_a": "Meningkatkan kesenjangan sosial antara kelompok kaya dan miskin",
    "opsi_b": "Memperkuat rasa persaudaraan dan kepedulian antarwarga",
    "opsi_c": "Memunculkan persaingan antaragama dalam kegiatan amal",
    "opsi_d": "Mengharuskan semua warga mengikuti aturan agama tertentu",
    "jawaban": "B",
    "rationale": "Aksi sosial lintas agama membantu mengikis prasangka dan membangun kohesi sosial serta persaudaraan kemanusiaan (ukhuwah basyariyah)."
  },
  {
    "id": 98,
    "soal": "Dalam sebuah komunitas, semua anggota diberikan kesempatan yang sama dalam pendidikan, pekerjaan, dan kehidupan sosial, tanpa memandang perbedaan gender, ras, atau status ekonomi. Hal ini mencerminkan prinsip....",
    "opsi_a": "Keadilan",
    "opsi_b": "Persamaan",
    "opsi_c": "Supremasi hukum",
    "opsi_d": "Pengawasan sosial",
    "jawaban": "B",
    "rationale": "Prinsip persamaan (al-musawah) menekankan bahwa setiap manusia memiliki kedudukan dan hak yang setara sebagai hamba Allah tanpa diskriminasi latar belakang sosial."
  },
  {
    "id": 99,
    "soal": "Di sebuah kantor, beberapa karyawan sering membicarakan keburukan teman mereka di belakangnya. Akibatnya, korban merasa tersisih dan tidak nyaman. Dampak negatif dari perilaku ini adalah....",
    "opsi_a": "Mempererat hubungan pertemanan antarpegawai",
    "opsi_b": "Menumbuhkan semangat kerja sama dalam tim",
    "opsi_c": "Menurunkan kepercayaan dan menyebabkan konflik antarpegawai",
    "opsi_d": "Meningkatkan motivasi kerja karena adanya kritik membangun",
    "jawaban": "C",
    "rationale": "Ghibah (menggunjing) merusak ukhuwah, menghancurkan reputasi seseorang, dan menciptakan lingkungan kerja yang beracun (toxic)."
  },
  {
    "id": 100,
    "soal": "Islam mengajarkan agar umatnya saling membantu dalam kebaikan dan takwa. Salah satu contoh konkret dari perintah ini adalah....",
    "opsi_a": "Mendukung kelompok tertentu tanpa mempertimbangkan nilai keadilan",
    "opsi_b": "Membantu teman dalam menyontek saat ujian agar mereka tidak gagal",
    "opsi_c": "Menutupi kesalahan teman meskipun ia melakukan kezaliman",
    "opsi_d": "Bekerjasama dalam tindakan yang membawa manfaat bagi sesama, seperti bakti sosial",
    "jawaban": "D",
    "rationale": "Bakti sosial adalah bentuk nyata implementasi ta'awun (tolong-menolong) dalam kebaikan yang mendatangkan manfaat bagi masyarakat luas."
  },
   {
  "id": 101,
  "soal": "Ahmad adalah seorang mahasiswa yang selalu memulai belajarnya dengan berdoa dan merasa bahwa mencari ilmu adalah bagian dari ibadah kepada Allah SWT. Ia juga rajin membaca dan berdiskusi untuk memperdalam pemahamannya. Bagaimana hubungan antara iman dan ilmu dalam membentuk budaya akademik seperti yang dilakukan Ahmad?",
  "opsi_a": "Iman menjadikan seseorang lebih semangat dalam menuntut ilmu karena menganggapnya sebagai ibadah",
  "opsi_b": "Ilmu dan iman tidak memiliki hubungan dalam membentuk budaya akademik",
  "opsi_c": "Iman hanya berkaitan dengan ibadah, sedangkan ilmu hanya untuk keperluan dunia",
  "opsi_d": "Ilmu lebih penting dari iman dalam membentuk budaya akademik",
  "jawaban": "A",
  "rationale": "Dalam Islam, iman dan ilmu tidak terpisahkan. Iman memberikan motivasi spiritual bagi seseorang untuk menuntut ilmu sebagai bentuk pengabdian kepada Allah, sehingga aktivitas akademik menjadi lebih bermakna dan berkelanjutan."
},
  {
    "id": 102,
    "soal": "Ali selalu datang tepat waktu dan menyelesaikan pekerjaan dengan baik. Bagaimana kedisiplinan dalam bekerja sesuai dengan ajaran Islam?",
    "opsi_a": "Kedisiplinan merupakan bagian dari profesionalisme dan mendapat pahala di sisi Allah.",
    "opsi_b": "Disiplin dalam pekerjaan hanya penting jika diawasi oleh atasan.",
    "opsi_c": "Islam tidak mengajarkan kedisiplinan dalam bekerja.",
    "opsi_d": "Kesuksesan dalam pekerjaan hanya bergantung pada relasi, bukan kedisiplinan.",
    "jawaban": "A",
    "rationale": "Disiplin dan amanah dalam bekerja adalah bagian dari perilaku ihsan dan profesionalisme (itqan) yang sangat dicintai oleh Allah."
  },
  {
    "id": 103,
    "soal": "Al-Qur’an sering menggunakan istilah an-naas untuk merujuk kepada manusia dalam arti....",
    "opsi_a": "Individu tertentu yang memiliki keistimewaan",
    "opsi_b": "Kumpulan manusia secara umum, baik mukmin maupun kafir",
    "opsi_c": "Hamba yang diciptakan hanya untuk beribadah",
    "opsi_d": "Makhluk yang memiliki tugas sebagai khalifah di bumi",
    "jawaban": "B",
    "rationale": "Istilah 'An-Naas' dalam Al-Qur'an biasanya merujuk pada dimensi sosial manusia secara kolektif tanpa memandang latar belakang keyakinan."
  },
  {
    "id": 104,
    "soal": "Dalam suatu komunitas Muslim, program zakat, infaq, dan sedekah digalakkan untuk membantu masyarakat miskin. Program ini mencerminkan....",
    "opsi_a": "Persaingan bebas dalam ekonomi",
    "opsi_b": "Keseimbangan antara hak individu dan kewajiban sosial",
    "opsi_c": "Menimbun kekayaan sebagai tanda keberhasilan",
    "opsi_d": "Mengutamakan kepentingan individu daripada masyarakat",
    "jawaban": "B",
    "rationale": "Zakat dan sedekah mengajarkan bahwa dalam harta individu terdapat hak orang lain, sehingga tercipta keseimbangan antara kepemilikan pribadi dan kesejahteraan sosial."
  },
  {
    "id": 105,
    "soal": "Allah SWT menegaskan dalam Al-Qur’an bahwa Nabi Dawud AS diangkat sebagai khalifah di bumi dan diperintahkan untuk memutuskan perkara dengan adil. Dalil tersebut adalah....",
    "opsi_a": "QS. Hud: 61",
    "opsi_b": "QS. Shad: 26",
    "opsi_c": "QS. Al-A’raf: 56",
    "opsi_d": "QS. Al-An’am: 165",
    "jawaban": "B",
    "rationale": "QS. Shad ayat 26 secara spesifik menyebutkan tentang pengangkatan Nabi Dawud sebagai khalifah dan perintah untuk menghukumi manusia dengan adil."
  },
   {
  "id": 106,
  "soal": "Sunnah memiliki berbagai peran dalam hubungannya dengan Al-Qur'an. Salah satu peran sunnah adalah menguatkan hukum suatu peristiwa yang telah ditetapkan dalam Al-Qur’an (Bayan At-Taqrir). Manakah contoh yang tepat untuk peran ini?",
  "opsi_a": "Kewajiban shalat dalam Al-Qur’an yang dijelaskan tata cara pengerjaannya melalui Sunnah",
  "opsi_b": "Larangan riba dalam Al-Qur’an yang diperkuat dengan hadits Nabi tentang bahaya dan jenis-jenis riba",
  "opsi_c": "Perintah zakat dalam Al-Qur’an yang diperinci oleh Sunnah mengenai kadar dan nisabnya",
  "opsi_d": "Kebolehan menikah yang kemudian dibatasi dengan syarat-syarat tertentu dalam Sunnah",
  "jawaban": "B",
  "rationale": "Bayan At-Taqrir (fungsi menguatkan) bertujuan memperkokoh hukum yang sudah ada di Al-Qur'an. Larangan riba sudah ada di Al-Qur'an, dan Sunnah hadir untuk mempertegas larangan tersebut agar tidak ada keraguan bagi umat."
},
  {
    "id": 107,
    "soal": "Mengapa ilmu menjadi dasar dalam memperkokoh iman seseorang melalui pemahaman keagungan Allah SWT?",
    "opsi_a": "ilmu membantu memahami sifat-sifat Allah yang Maha Esa dan Maha Kuasa.",
    "opsi_b": "ilmu hanya digunakan untuk memahami hukum Islam tanpa kaitan dengan iman.",
    "opsi_c": "ilmu menjadikan manusia bebas berbuat sesuka hati tanpa takut kepada Allah.",
    "opsi_d": "ilmu lebih berfokus pada aspek duniawi daripada hubungan dengan Allah.",
    "jawaban": "A",
    "rationale": "Dengan ilmu pengetahuan (baik ayat qauliyah maupun kauniyah/alam semesta), seseorang dapat lebih menyadari kebesaran penciptaan Allah, yang pada gilirannya memperkuat keimanan."
  },
  {
    "id": 108,
    "soal": "Al-Qur’an memberikan banyak perhatian terhadap kesehatan dan kedokteran. Salah satu contoh ayat yang berkaitan dengan kesehatan adalah....",
    "opsi_a": "Wa idza maridtu fahuwa yashfin (QS. Asy-Syu‘ara: 80)",
    "opsi_b": "Alif laam miim (QS. Al-Baqarah: 1)",
    "opsi_c": "La ikraha fid-din (QS. Al-Baqarah: 256)",
    "opsi_d": "Inna anzalnahu fi lailatil qadr (QS. Al-Qadr: 1)",
    "jawaban": "A",
    "rationale": "Ayat 'Wa idza maridtu fahuwa yashfin' memiliki arti 'dan apabila aku sakit, Dialah yang menyembuhkan aku', yang menunjukkan pengakuan akan adanya penyakit dan Allah sebagai penyembuh."
  },
  {
    "id": 109,
    "soal": "Dalam Islam, Sunnah memiliki kedudukan penting sebagai sumber hukum setelah Al-Qur’an. Hal ini didasarkan pada dalil bahwa....",
    "opsi_a": "Sunnah Nabi SAW merupakan wahyu yang tidak tertulis dan menjadi bagian dari ajaran Islam",
    "opsi_b": "Sunnah hanya berupa kebiasaan Nabi SAW yang tidak relevan dengan hukum Islam",
    "opsi_c": "Sunnah Nabi SAW tidak diperlukan jika Al-Qur’an sudah mencakup semua aspek hukum",
    "opsi_d": "Sunnah Nabi SAW hanya bersifat anjuran dan tidak mengandung ketetapan hukum",
    "jawaban": "A",
    "rationale": "Sunnah adalah wahyu ghairu matlu (wahyu yang tidak dibacakan/tidak termaktub dalam Al-Qur'an) yang berfungsi menjelaskan dan merinci hukum-hukum Allah."
  },
  {
    "id": 110,
    "soal": "Dalam Islam, menuntut ilmu merupakan kewajiban yang diperintahkan langsung oleh Allah SWT. Hal ini sesuai dengan ayat Al-Qur'an berikut:",
    "opsi_a": "Iqra’ bismi rabbika alladzi khalaq (Al-‘Alaq: 1)",
    "opsi_b": "La yukallifullahu nafsan illa wus’aha (Al-Baqarah: 286)",
    "opsi_c": "Wa’tasimū bihablillāhi jamī‘an (Ali ‘Imran: 103)",
    "opsi_d": "Fa inna ma’al ‘usri yusra (Al-Insyirah: 6)",
    "jawaban": "A",
    "rationale": "Perintah 'Iqra' (bacalah) pada wahyu pertama merupakan pondasi utama kewajiban literasi dan mencari ilmu bagi setiap Muslim."
  },
  {
    "id": 111,
    "soal": "Dalam sebuah penelitian, ditemukan bahwa banyak masyarakat masih memiliki pemahaman yang terbatas tentang hukum syariat, sehingga sering terjadi penolakan. Salah satu penyebab utamanya adalah....",
    "opsi_a": "Kurangnya pendidikan dan sosialisasi hukum Islam",
    "opsi_b": "Ketidaksiapan pemerintah dalam menerapkan hukum syariat",
    "opsi_c": "Tidak adanya ulama yang mendukung hukum syariat",
    "opsi_d": "Pengaruh budaya asing yang masuk ke dalam masyarakat",
    "jawaban": "A",
    "rationale": "Kurangnya edukasi sistematis membuat masyarakat tidak memahami filosofi rahmatan lil alamin dari hukum Islam, sehingga muncul kekhawatiran yang tidak berdasar."
  },
  {
    "id": 112,
    "soal": "Seorang muslim harus memastikan produknya memiliki sertifikasi halal. Salah satu contoh penerapan hukum halal dalam kehidupan sehari-hari adalah....",
    "opsi_a": "Memakan makanan yang bersumber dari hewan yang disembelih sesuai syariat",
    "opsi_b": "Mengonsumsi makanan tanpa melihat sumbernya",
    "opsi_c": "Membeli barang bajakan karena harganya lebih murah",
    "opsi_d": "Menggunakan uang riba untuk modal usaha",
    "jawaban": "A",
    "rationale": "Penyembelihan syar'i adalah syarat mutlak kehalalan daging hewan (yang halal dimakan) sebelum dikonsumsi oleh Muslim."
  },
  {
    "id": 113,
    "soal": "Salah satu manfaat mengamalkan ilmu bagi diri sendiri adalah meningkatkan keimanan dan ketakwaan. Hal ini terjadi karena....",
    "opsi_a": "Ilmu dapat menggantikan ibadah wajib yang lain",
    "opsi_b": "Ilmu menjadikan seseorang lebih kaya dan terpandang",
    "opsi_c": "Ilmu dapat digunakan untuk mendapatkan kekuasaan",
    "opsi_d": "Ilmu membantu seseorang memahami ajaran agama dengan lebih baik",
    "jawaban": "D",
    "rationale": "Ilmu agama memberikan pemahaman mendalam tentang alasan di balik suatu perintah Allah, sehingga ketaatan dilakukan atas dasar kesadaran, bukan sekadar ikut-ikutan."
  },
  {
    "id": 114,
    "soal": "Seorang mahasiswa tetap melakukan salat berjamaah meskipun dalam kondisi lelah dan sibuk. Sikap mahasiswa tersebut mencerminkan....",
    "opsi_a": "Kebiasaan yang terbentuk dari lingkungan, bukan karena dorongan keimanan",
    "opsi_b": "Ketundukan kepada Allah yang menjadi ciri orang yang benar-benar beriman",
    "opsi_c": "Pemaksaan diri dalam ibadah yang dapat menurunkan kualitas keimanannya",
    "opsi_d": "Sikap fanatik dalam beribadah yang tidak mempertimbangkan kondisi fisik",
    "jawaban": "B",
    "rationale": "Kemampuan mengalahkan hawa nafsu dan rasa lelah demi memenuhi panggilan Allah adalah bukti nyata kualitas iman yang tangguh."
  },
  {
    "id": 115,
    "soal": "Dalam bahasa Arab, istilah yang sering digunakan untuk menyebut agama adalah....",
    "opsi_a": "Ma’ruf",
    "opsi_b": "Sunnah",
    "opsi_c": "Ibadah",
    "opsi_d": "Ad-Deen",
    "jawaban": "D",
    "rationale": "Ad-Deen berarti tatanan, cara hidup, atau kepatuhan yang mencakup hubungan vertikal dengan Tuhan dan horizontal dengan sesama."
  },
  {
    "id": 116,
    "soal": "Islam menjunjung tinggi kebebasan selama tidak melanggar syariat. Prinsip hukum Islam yang berkaitan dengan kebebasan ini disebut....",
    "opsi_a": "Prinsip musawah",
    "opsi_b": "Prinsip tasamuh",
    "opsi_c": "Prinsip al-hurriyah",
    "opsi_d": "Prinsip ta’awun",
    "jawaban": "C",
    "rationale": "Al-Hurriyah adalah prinsip kemerdekaan atau kebebasan yang mencakup kebebasan beragama, berpikir, dan berpendapat dalam koridor moralitas."
  },
  {
  "id": 117,
  "soal": "Dalam Islam, konsep musyawarah menjadi prinsip utama dalam pengambilan keputusan, baik dalam keluarga, pemerintahan, maupun komunitas. Hal ini ditegaskan dalam Al-Qur'an, salah satunya dalam....",
  "opsi_a": "QS. Al-Baqarah: 256",
  "opsi_b": "QS. Asy-Syura: 38",
  "opsi_c": "QS. Al-Ma'un: 1-3",
  "opsi_d": "QS. Al-Kahfi: 29",
  "jawaban": "B",
  "rationale": "QS. Asy-Syura ayat 38 secara eksplisit menyebutkan bahwa salah satu karakter utama orang beriman adalah menyelesaikan urusan mereka melalui musyawarah. Ayat ini menjadi fondasi demokrasi dan demokrasi deliberatif dalam perspektif Islam."
},
   {
  "id": 118,
  "soal": "Dalam Surah Al-Israa’ ayat 23, Allah SWT berfirman: وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوٓا۟ إِلَّآ إِيَّاهُ وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ ٱلْكِبَرَ أَحَدُهُمَآ أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَآ أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل lَّهُمَا قَوْلًا كَرِيمًا. Bagaimana Sunnah Nabi menguatkan hukum dalam ayat ini?",
  "opsi_a": "Nabi menyatakan dalam hadits bahwa ridha Allah tergantung pada ridha orang tua.",
  "opsi_b": "Nabi membolehkan seseorang untuk berbicara kasar kepada orang tua jika sedang marah.",
  "opsi_c": "Nabi menjelaskan bahwa berbakti kepada orang tua hanya wajib jika mereka masih hidup.",
  "opsi_d": "Nabi menegaskan bahwa cukup dengan mendoakan orang tua tanpa harus berbakti secara nyata.",
  "jawaban": "A",
  "rationale": "Hadits Nabi mengenai ridha Allah yang bergantung pada ridha orang tua merupakan penguat (Bayan At-Taqrir) terhadap perintah berbuat baik kepada kedua orang tua yang ada dalam Surah Al-Israa' ayat 23."
},
  {
    "id": 119,
    "soal": "QS Al-Israa’/17:23-24 melarang seorang anak berkata kasar kepada orang tua, termasuk mengatakan 'ah'. Dalam konteks kehidupan modern, bentuk lain dari larangan ini dapat berupa....",
    "opsi_a": "Mengabaikan panggilan orang tua saat sibuk bermain ponsel",
    "opsi_b": "Tidak membelikan hadiah untuk orang tua saat hari ulang tahunnya",
    "opsi_c": "Meminta izin kepada orang tua sebelum mengambil keputusan",
    "opsi_d": "Berbicara dengan orang tua menggunakan bahasa formal dan sopan",
    "jawaban": "A",
    "rationale": "Larangan berkata 'ah' (uff) merupakan batas minimal larangan menyakiti hati orang tua. Dalam konteks modern, sikap tidak peduli atau mengabaikan orang tua karena distraksi teknologi termasuk bentuk durhaka halus yang dilarang ayat ini."
  },
  {
    "id": 120,
    "soal": "Agama yang memiliki misi untuk menyebarkan ajarannya ke seluruh dunia tanpa terbatas oleh ras atau wilayah disebut....",
    "opsi_a": "Agama Misionaris",
    "opsi_b": "Agama Nonmisionaris",
    "opsi_c": "Agama Rasial",
    "opsi_d": "Agama Tradisional",
    "jawaban": "A",
    "rationale": "Agama misionaris adalah agama yang ajarannya bersifat universal dan mewajibkan pemeluknya untuk menyebarkan ajaran tersebut kepada orang lain di seluruh penjuru dunia."
  },
  {
    "id": 121,
    "soal": "Islam memberikan pedoman moral dalam penggunaan teknologi. Di antara pilihan berikut, manakah yang sesuai dengan etika Islam dalam penggunaan teknologi?",
    "opsi_a": "Menggunakan teknologi untuk menebar manfaat dan kebaikan.",
    "opsi_b": "Menyebarkan informasi tanpa memeriksa kebenarannya.",
    "opsi_c": "Menggunakan teknologi untuk kepentingan pribadi tanpa memikirkan dampak sosial.",
    "opsi_d": "Memanfaatkan teknologi tanpa mempertimbangkan hukum halal dan haram",
    "jawaban": "A",
    "rationale": "Etika Islam menekankan bahwa setiap sarana (termasuk teknologi) harus digunakan untuk tujuan kemaslahatan (manfaat) dan menjauhi kemudaratan."
  },
  {
    "id": 122,
    "soal": "Di bawah ini adalah beberapa contoh perbuatan yang sering dilakukan dalam kehidupan sehari-hari:<br>Manakah yang termasuk amal shalih?</br><br>1)	Menolong teman yang sedang terkena musibah</br><br>2)	Berinfak kepada fakir miskin</br><br>3)	Menyontek saat ujian agar mendapat nilai tinggi</br><br>Sikap menjaga kebersihan diri, kesehatan jasmani dan rohani mencerminkan hubungan moral dan akhlak dengan.....</br>",
    "opsi_a": "Diri sendiri",
    "opsi_b": "Allah",
    "opsi_c": "Keluarga",
    "opsi_d": "Sesama manusia",
    "jawaban": "A",
    "rationale": "Menjaga kesehatan dan kebersihan adalah bentuk amanah terhadap tubuh yang diberikan Allah, sehingga dikategorikan sebagai akhlak terhadap diri sendiri."
  },
  {
    "id": 123,
    "soal": "Perhatikan pernyataan berikut:<br>Pernyataan yang benar terkait pentingnya kejujuran dalam belajar adalah ....</br><br>1)	Kejujuran dalam belajar membentuk karakter yang bertanggung jawab.</br><br>2)	Menyalin tugas dari internet tanpa menyebutkan sumber bukan masalah besar</br><br>3)	Bersikap jujur dalam belajar membantu dalam pemahaman yang lebih mendalam.</br><br>Saat ini, banyak kasus kejahatan seperti korupsi, penyalahgunaan narkoba, serta pergaulan bebas yang semakin meningkat di berbagai kalangan masyarakat. Kondisi ini menunjukkan adanya tantangan dalam pembinaan iman yang berkaitan dengan....</br>",
    "opsi_a": "Krisis moral dan etika",
    "opsi_b": "Kemajuan teknologi",
    "opsi_c": "Relativisme budaya",
    "opsi_d": "Tekanan hidup dan materialisme",
    "jawaban": "A",
    "rationale": "Meningkatnya angka kriminalitas dan maksiat di masyarakat adalah indikator utama terjadinya dekadensi atau krisis moral dan etika akibat lemahnya fondasi keimanan."
  },
  {
    "id": 124,
    "soal": "Ayat dalam Al-Qur’an yang menjelaskan bahwa manusia diciptakan dari saripati tanah terdapat dalam....",
    "opsi_a": "QS Al-Mu’minuun (23): 12",
    "opsi_b": "QS Al-Mu’minuun (23): 13",
    "opsi_c": "QS Al-Mu’minuun (23): 14",
    "opsi_d": "QS Qaaf (50): 16",
    "jawaban": "A",
    "rationale": "QS. Al-Mu'minun ayat 12 menyatakan: 'Dan sesungguhnya Kami telah menciptakan manusia dari suatu saripati (berasal) dari tanah'."
  },
  {
    "id": 125,
    "soal": "Seorang pemimpin di sebuah organisasi mahasiswa selalu memberikan perlakuan khusus kepada kelompok tertentu dan mengabaikan kepentingan kelompok lain. Akibatnya, banyak anggota organisasi yang mulai kehilangan kepercayaan dan enggan berpartisipasi dalam kegiatan. Apa dampak negatif utama dari perilaku pemimpin tersebut?",
    "opsi_a": "meningkatkan persaingan sehat antaranggota organisasi",
    "opsi_b": "memperkuat loyalitas kelompok tertentu dalam organisasi",
    "opsi_c": "menurunkan rasa kebersamaan dan menimbulkan perpecahan",
    "opsi_d": "memotivasi anggota lain untuk lebih aktif agar diperhatikan",
    "jawaban": "C",
    "rationale": "Ketidakadilan pemimpin merusak soliditas organisasi, memicu kecemburuan sosial, dan akhirnya menyebabkan perpecahan antaranggota."
  },
  {
    "id": 126,
    "soal": "Seorang pejabat memiliki kesempatan untuk melakukan korupsi tanpa diketahui oleh orang lain. Namun, ia memilih untuk tidak melakukannya karena yakin bahwa perbuatannya akan mendapat balasan di akhirat. Keyakinan ini menunjukkan bahwa keimanan kepada hari akhir dapat mencegah seseorang dari....",
    "opsi_a": "Berbuat zalim terhadap orang lain",
    "opsi_b": "Berpikir kritis dalam mengambil keputusan",
    "opsi_c": "Bertindak berdasarkan opini publik",
    "opsi_d": "Menjadi lebih cerdas dalam mengatur keuangan",
    "jawaban": "A",
    "rationale": "Kesadaran akan adanya pengadilan Allah di hari akhir (Yaumul Hisab) berfungsi sebagai rem moral yang paling efektif untuk mencegah tindakan zalim seperti korupsi."
  },
  {
    "id": 127,
    "soal": "Dalam Islam, amanah adalah salah satu sifat wajib yang harus dimiliki seorang pemimpin. Namun, dalam praktik pemerintahan modern, amanah sering kali diuji oleh tekanan politik dan ekonomi. Dalam situasi di mana seorang pemimpin harus memilih antara keputusan yang menguntungkan kelompok tertentu atau keputusan yang sesuai dengan kepentingan umum, sikap amanah yang benar adalah....",
    "opsi_a": "Mengutamakan keputusan yang menguntungkan kelompok paling berpengaruh",
    "opsi_b": "Mengambil keputusan berdasarkan nilai-nilai keadilan dan kemaslahatan rakyat meskipun berisiko",
    "opsi_c": "Mengikuti keputusan yang diinginkan oleh mayoritas tanpa mempertimbangkan dampak",
    "opsi_d": "Menyesuaikan kebijakan dengan tuntutan pihak pemberi dukungan finansial",
    "jawaban": "B",
    "rationale": "Amanah kepemimpinan berarti memegang teguh mandat untuk kepentingan rakyat banyak dan menegakkan keadilan, bukan untuk kepentingan golongan atau pemodal."
  },
  {
    "id": 128,
    "soal": "Di banyak negara Muslim, pemisahan antara agama dan negara menjadi tren yang semakin menguat, di mana nilai-nilai Islam tidak lagi menjadi dasar utama dalam kebijakan negara. Fenomena ini disebut....",
    "opsi_a": "Dominasi kekuasaan global",
    "opsi_b": "Tuntutan modernisasi dan hak asasi manusia",
    "opsi_c": "Sekularisasi politik",
    "opsi_d": "Pluralitas ideologi dan sistem pemerintahan",
    "jawaban": "C",
    "rationale": "Sekularisasi adalah proses pemisahan urusan duniawi (politik/negara) dari otoritas dan nilai-nilai keagamaan."
  },
  {
    "id": 129,
    "soal": "Seorang mahasiswa yang selalu mengevaluasi dirinya dan mencari kebenaran berdasarkan fakta serta logika telah mengamalkan sikap....",
    "opsi_a": "Tawakal",
    "opsi_b": "Mawas diri dan bersikap ilmiah",
    "opsi_c": "Optimis dalam menghadapi masa depan",
    "opsi_d": "Tidak sombong",
    "jawaban": "B",
    "rationale": "Budaya akademik Islam menuntut keseimbangan antara evaluasi diri (muhasabah) dengan penggunaan akal sehat (berpikir ilmiah) dalam mencari kebenaran."
  },
  {
    "id": 130,
    "soal": "Di era modern, kebebasan sering kali dipahami sebagai hak individu untuk melakukan apa saja tanpa batasan. Dalam pandangan Islam, kebebasan harus dibatasi oleh ....",
    "opsi_a": "norma sosial dan budaya yang berkembang",
    "opsi_b": "kepentingan mayoritas masyarakat",
    "opsi_c": "hukum Allah SWT dan prinsip syariah",
    "opsi_d": "kebiasaan masyarakat setempat",
    "jawaban": "C",
    "rationale": "Kebebasan dalam Islam bukanlah kebebasan mutlak (liberal), melainkan kebebasan yang bertanggung jawab di bawah bingkai syariat agar tidak merugikan diri sendiri dan orang lain."
  },
  {
    "id": 131,
    "soal": "Dalam suatu musyawarah desa untuk menentukan alokasi dana pembangunan, seorang tokoh masyarakat yang berpengaruh mendominasi pembicaraan dan menolak pendapat warga lain. Apa tantangan utama yang muncul dalam musyawarah tersebut?",
    "opsi_a": "tidak adanya aturan tertulis dalam musyawarah",
    "opsi_b": "dominasi kelompok atau individu tertentu",
    "opsi_c": "kurangnya partisipasi warga dalam musyawarah",
    "opsi_d": "keputusan diambil tanpa pertimbangan logis",
    "jawaban": "B",
    "rationale": "Musyawarah yang sehat menuntut kesetaraan suara; dominasi satu orang menghambat esensi musyawarah untuk mencapai mufakat yang objektif."
  },
  {
    "id": 132,
    "soal": "Keyakinan bahwa roh atau kekuatan gaib terdapat dalam benda-benda alam seperti pohon, batu, dan sungai disebut ....",
    "opsi_a": "Politeisme",
    "opsi_b": "Henoteisme",
    "opsi_c": "Animisme/Dinamisme",
    "opsi_d": "Deisme",
    "jawaban": "C",
    "rationale": "Animisme adalah kepercayaan kepada roh yang mendiami benda, sedangkan dinamisme adalah kepercayaan adanya kekuatan gaib pada benda tertentu."
  },
  {
    "id": 133,
    "soal": "Dalam Islam, semua manusia memiliki derajat yang sama di hadapan Allah SWT. Prinsip persamaan ini dijelaskan dalam ayat:",
    "opsi_a": "(QS. Al-Hujurat: 13).",
    "opsi_b": "(QS. An-Nisa: 103).",
    "opsi_c": "(QS. Al-Isra: 32).",
    "opsi_d": "(QS. At-Tin: 4).",
    "jawaban": "A",
    "rationale": "QS. Al-Hujurat: 13 menegaskan bahwa yang paling mulia di sisi Allah adalah yang paling bertakwa, tanpa memandang suku, bangsa, atau keturunan."
  },
  {
    "id": 134,
    "soal": "Sebagian proses penciptaan terjadi sangat cepat menurut pandangan manusia, seperti dalam peristiwa mukjizat Rasul Allah. Salah satu contoh mukjizat tersebut adalah....",
    "opsi_a": "Penciptaan manusia yang melalui tahapan tertentu",
    "opsi_b": "Mukjizat Nabi Muhammad SAW membelah bulan",
    "opsi_c": "Perputaran bumi mengelilingi matahari",
    "opsi_d": "Proses fotosintesis tumbuhan",
    "jawaban": "B",
    "rationale": "Membelah bulan adalah kejadian luar biasa (mukjizat) yang terjadi secara instan atas izin Allah sebagai bukti kenabian, berbeda dengan proses alamiah yang berjalan lambat."
  },
  {
    "id": 135,
    "soal": "Meyakini bahwa Allah memiliki nama-nama dan sifat-sifat yang sempurna, tanpa menyerupakan-Nya dengan makhluk-Nya, merupakan konsep....",
    "opsi_a": "Tauhid Rububiyyah",
    "opsi_b": "Tauhid Asma' wa Sifat",
    "opsi_c": "Tauhid Hakimiyyah",
    "opsi_d": "Tauhid Irodah wa Qadar",
    "jawaban": "B",
    "rationale": "Tauhid Asma' wa Sifat adalah mengesakan Allah dalam nama-nama dan sifat-sifat-Nya sesuai dengan apa yang Dia tetapkan dalam Al-Qur'an dan Sunnah."
  },
  {
    "id": 136,
    "soal": "Perhatikan pernyataan berikut:<br>Berikut ini yang merupakan dampak positif yang ditimbulkan oleh kerukunan antar umat beragama tersebut adalah….</br><br>1)	Menurunnya potensi konflik antar kelompok agama dalam Masyarakat</br><br>2)	Munculnya sikap acuh terhadap perbedaan keyakinan di lingkungan sekitar</br><br>3)	Tumbuhnya semangat persatuan dan kesatuan dalam keberagaman</br><br>Sebuah negara yang dipimpin oleh seorang pemimpin yang memiliki integritas tinggi mengalami peningkatan pesat dalam ekonomi dan stabilitas sosial. Faktor apa yang paling mungkin berkontribusi terhadap kemajuan ini?</br>",
    "opsi_a": "Rakyat lebih patuh terhadap pemerintah tanpa adanya protes",
    "opsi_b": "Investasi asing dan dalam negeri meningkat karena kepercayaan terhadap kepemimpinan",
    "opsi_c": "Semua kebijakan pemerintah diterima tanpa ada perbedaan pendapat",
    "opsi_d": "Pemimpin memiliki kekuasaan mutlak dalam pengambilan keputusan",
    "jawaban": "B",
    "rationale": "Integritas pemimpin menciptakan kepastian hukum dan iklim usaha yang bersih (bebas suap), sehingga investor merasa aman untuk menanamkan modalnya."
  },

];

// =========================================================================================
// 2. LOGIKA PROGRAM UNTUK FEEDBACK INSTAN
// =========================================================================================

let currentQuestionIndex = 0;
let correctCount = 0;
// Menyimpan jawaban pengguna: {questionId: 'A', ...}
let userAnswers = {}; 
// Menyimpan status soal yang sudah dijawab: {questionId: true, ...}
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById('quiz-container');
const questionArea = document.getElementById('question-area');
const nextBtn = document.getElementById('next-btn');
const feedbackArea = document.getElementById('feedback-area');
const scoreDisplay = document.getElementById('correct-count');
const nextBtnText = document.querySelector('#navigation-area button');


// Fungsi untuk memuat dan menampilkan soal
function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = 'none'; // Sembunyikan feedback
    feedbackArea.innerHTML = ''; 

    const question = dataSoal[index];

    const options = [
        { label: 'A', text: question.opsi_a },
        { label: 'B', text: question.opsi_b },
        { label: 'C', text: question.opsi_c },
        { label: 'D', text: question.opsi_d }
    ];

    let optionsHtml = '';
    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? 'checked' : '';
        const isDisabled = answeredQuestions[question.id] ? 'disabled' : '';
        const customClass = answeredQuestions[question.id] ? 'option-answered' : '';
        
        optionsHtml += `
            <input type="radio" id="q${question.id}_${opt.label}" name="q${question.id}" value="${opt.label}" ${isChecked} ${isDisabled}
                   onclick="handleAnswer(${question.id}, '${opt.label}')">
            <label for="q${question.id}_${opt.label}" class="option-label ${customClass}" id="label_q${question.id}_${opt.label}">
                <strong>${opt.label}.</strong> ${opt.text}
            </label>
        `;
    });

    questionArea.innerHTML = `
        <h3 class="question-number">Soal ${index + 1} dari ${totalQuestions}</h3>
        <p class="question-text">${question.soal}</p>
        <div class="options-container">
            ${optionsHtml}
        </div>
    `;
    
    // Update tombol next
    nextBtnText.textContent = `Soal Selanjutnya (${index + 1}/${totalQuestions})`;
    nextBtn.disabled = !answeredQuestions[question.id]; // Nonaktifkan jika belum dijawab

    // Jika sudah dijawab, tampilkan kembali feedback dan highlight
    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fungsi untuk mencatat jawaban, memberikan feedback, dan highlight
function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return; // Cegah double-click
    
    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;
    const question = dataSoal.find(q => q.id === questionId);

    // 1. Cek Jawaban dan Hitung Skor
    const isCorrect = selectedOption === question.jawaban;
    if (isCorrect) {
        correctCount++;
    }
    scoreDisplay.textContent = correctCount;

    // 2. Tampilkan Feedback dan Highlight
    showFeedbackAndHighlight(question, selectedOption);

    // 3. Nonaktifkan semua radio button untuk soal ini
    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    // 4. Aktifkan tombol 'Selanjutnya'
    nextBtn.disabled = false;
    
    // Update tombol next text
    nextBtnText.textContent = `Soal Selanjutnya (${currentQuestionIndex + 1}/${totalQuestions})`;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;
    
    // Tampilkan pesan Benar/Salah
    feedbackArea.style.display = 'block';
    feedbackArea.className = isCorrect ? 'feedback-area feedback-correct' : 'feedback-area feedback-incorrect';
    
    const feedbackTitle = isCorrect ? 'Selamat, Jawaban Anda Benar!' : 'Maaf, Jawaban Anda Salah.';
    
    feedbackArea.innerHTML = `
        <h3>${feedbackTitle}</h3>
        <p>Jawaban yang Benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    // Highlight Opsi Jawaban
    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    
    // Hilangkan highlight sebelumnya (jika ada) dan tambahkan class answered
    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add('option-answered'); // Semua opsi sudah tidak bisa diklik
    });

    // Highlight jawaban yang benar (selalu hijau)
    if (correctLabel) {
        correctLabel.classList.add('correct-option');
    }
    
    // Jika salah, highlight jawaban pengguna (merah)
    if (!isCorrect) {
        const incorrectLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        if (incorrectLabel) {
            incorrectLabel.classList.add('incorrect-option');
        }
    }
}


// Fungsi pindah ke soal berikutnya
function nextQuestion() {
    if (currentQuestionIndex < totalQuestions) {
        loadQuestion(currentQuestionIndex + 1);
    }
}

// Fungsi untuk menampilkan hasil akhir
function showFinalResult() {
    quizContainer.style.display = 'none';
    const resultArea = document.getElementById('final-result-area');
    resultArea.style.display = 'block';

    document.getElementById('total-questions').textContent = totalQuestions;
    document.getElementById('final-correct-answers').textContent = correctCount;
    document.getElementById('final-score').textContent = correctCount; // Skor = Jumlah Benar

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// Inisialisasi: Muat soal pertama saat halaman selesai dimuat
window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};