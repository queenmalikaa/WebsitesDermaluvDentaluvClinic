import { Treatment, Product, Testimonial, BeforeAfterEntry, Doctor, Clinic, TreatmentCategory, ProductCategory, ClinicLocationCategory } from './types';

export const treatments: Treatment[] = [
  // Dental Treatments
  {
    id: 'd1',
    name: 'Laser Teeth Whitening',
    category: TreatmentCategory.DENTAL,
    shortDescription: 'Get a brighter, more confident smile in just one session with our advanced laser whitening technology.',
    longDescription: 'Our professional laser teeth whitening treatment is a fast, effective, and safe way to remove stains caused by coffee, tea, and other lifestyle factors. The procedure uses a powerful yet gentle laser to activate a whitening gel, resulting in teeth that are several shades lighter.',
    benefits: ['Instantly brighter smile', 'Removes tough stains', 'Safe and effective procedure', 'Boosts confidence'],
    price: 3500000,
    imageUrl: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'd2',
    name: 'Dental Scaling & Polishing',
    category: TreatmentCategory.DENTAL,
    shortDescription: 'A deep cleaning procedure to remove plaque and tartar for healthier gums and teeth.',
    longDescription: 'Dental scaling and polishing is a crucial part of oral hygiene. Our dentists use specialized tools to remove hardened plaque (tartar) from above and below the gum line, followed by a polishing to remove surface stains and leave your teeth feeling smooth and clean.',
    benefits: ['Prevents gum disease', 'Removes plaque and tartar buildup', 'Freshens breath', 'Brighter teeth'],
    price: 800000,
    imageUrl: 'https://images.unsplash.com/photo-1606214242691-344075b2ba39?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'd3',
    name: 'Porcelain Veneers',
    category: TreatmentCategory.DENTAL,
    shortDescription: 'Custom-made, thin porcelain shells to perfect the appearance of your front teeth.',
    longDescription: 'Porcelain veneers are an excellent cosmetic solution for teeth that are chipped, stained, slightly misaligned, or have gaps. Each veneer is meticulously crafted to match your desired tooth shape and color, bonded to the front surface of your teeth to create a flawless, natural-looking smile.',
    benefits: ['Corrects cosmetic imperfections', 'Durable and long-lasting', 'Stain-resistant', 'Natural appearance'],
    price: 6000000,
    imageUrl: 'https://images.unsplash.com/photo-1589808398480-1a24860b9a8f?q=80&w=800&auto=format&fit=crop'
  },
  
  // Aesthetic Treatments
  {
    id: '2',
    name: 'Pico Laser Shoot For Rejuvenation',
    category: TreatmentCategory.ANTI_AGING,
    shortDescription: 'Merupakan jenis treatment untuk mengatasi flek hitam dan bekas jerawat, dan kulit kusam.',
    longDescription: 'Pico Laser Shoot For Rejuvenation menggunakan pulsa laser ultra-cepat untuk memecah pigmentasi yang tidak diinginkan seperti flek hitam dan bekas jerawat, serta merangsang produksi kolagen untuk peremajaan kulit. Hasilnya adalah kulit yang lebih cerah, halus, dan tampak lebih muda dengan downtime minimal.',
    benefits: ['Menghilangkan flek hitam', 'Mengurangi bekas jerawat', 'Mencerahkan kulit kusam', 'Peremajaan kulit'],
    price: 2500000,
    imageUrl: 'https://images.unsplash.com/photo-1612078903191-4b1a8a2a7a8d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Hydrating Skin Booster',
    category: TreatmentCategory.SKIN_REPAIR,
    shortDescription: 'Injectable treatment to deeply hydrate and improve skin quality from within.',
    longDescription: 'Skin Boosters involve micro-injections of hyaluronic acid into the skin. This treatment hydrates the skin from the inside out, improving skin elasticity, firmness, and radiance. It is perfect for tired, dull, and dehydrated skin.',
    benefits: ['Deep hydration', 'Improved elasticity', 'Radiant glow', 'Smoother skin'],
    price: 1800000,
    imageUrl: 'https://images.unsplash.com/photo-1556951155-bf1c390500a5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'PRP - Platelet Rich Plasma',
    category: TreatmentCategory.ACNE_AND_SCAR,
    shortDescription: 'Merupakan treatment menggunakan PRP (Platelet Rich Plasma) yang merupakan bagian dari darah kita yang kaya akan faktor pertumbuhan untuk meregenerasi kulit dan mengatasi bekas luka.',
    longDescription: "Perawatan Platelet Rich Plasma (PRP) adalah prosedur regeneratif yang menggunakan kekuatan penyembuhan dari darah Anda sendiri. Sejumlah kecil darah diambil, lalu diproses untuk memisahkan plasma yang kaya trombosit. Plasma ini kemudian diinjeksikan kembali ke area kulit yang bermasalah untuk merangsang produksi kolagen, memperbaiki tekstur kulit, dan secara signifikan mengurangi tampilan bekas jerawat dan luka.",
    benefits: ['Mengurangi bekas jerawat (bopeng)', 'Merangsang produksi kolagen', 'Memperbaiki tekstur kulit', 'Mencerahkan kulit'],
    price: 2000000,
    imageUrl: 'https://images.unsplash.com/photo-1631214524022-2612b704c44f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '9',
    name: 'Bright Skin AHA Booster',
    category: TreatmentCategory.GLOWING,
    shortDescription: 'Merupakan perawatan kulit dengan teknik penyuntikan HA (Hyaluronic Acid) ke dalam lapisan kulit untuk mencerahkan dan melembapkan.',
    longDescription: 'Bright Skin AHA Booster adalah perawatan pencerah kulit yang inovatif. Dengan menyuntikkan Hyaluronic Acid (HA) yang diperkaya dengan Alpha Hydroxy Acid (AHA) langsung ke dalam lapisan kulit, perawatan ini memberikan hidrasi mendalam, merangsang regenerasi sel, dan secara efektif mencerahkan kulit dari dalam. Hasilnya adalah kulit yang tampak lebih cerah, segar, dan bercahaya.',
    benefits: ['Mencerahkan kulit kusam', 'Hidrasi kulit mendalam', 'Memperbaiki tekstur kulit', 'Merangsang regenerasi sel kulit'],
    price: 1700000,
    imageUrl: 'https://images.unsplash.com/photo-1616394584738-654632f2752c?q=80&w=800&auto=format&fit=crop'
  },
];

const shopeeStoreUrl = 'http://shopee.co.id/dermaluv';

export const products: Product[] = [
    { id: '16', name: 'ANTI AGING', description: 'Rangkaian perawatan yang dirancang untuk mengurangi tanda-tanda penuaan dini, menjaga elastisitas kulit, serta memberikan tampilan lebih kencang, halus, dan awet muda.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/proempat.png?updatedAt=1757745194167', price: 400000, shopeeUrl: shopeeStoreUrl },
    { id: '15', name: 'ANTI ACNE', description: 'Perawatan khusus kulit berjerawat untuk membantu mengontrol minyak berlebih, meredakan peradangan, serta menjaga pori-pori tetap bersih agar kulit tampak lebih sehat dan bebas jerawat.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/produa.png?updatedAt=1757745216377', price: 250000, shopeeUrl: shopeeStoreUrl },
    { id: '14', name: 'BRIGHTENING', description: 'Rangkaian perawatan yang diformulasikan untuk mencerahkan kulit kusam, menyamarkan noda, serta meratakan warna kulit agar tampak lebih segar dan bercahaya alami.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/protiga.png?updatedAt=1757745140290', price: 200000, shopeeUrl: shopeeStoreUrl },
    { id: '13', name: 'Flawless Moist', description: 'Pelembap wajah yang diformulasikan untuk menjaga kelembapan optimal sekaligus menutrisi kulit. Membantu membuat kulit tampak lebih halus, lembut, dan bercahaya sepanjang hari.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/prolima.png?updatedAt=1757745193562', price: 143000, shopeeUrl: shopeeStoreUrl },
    { id: '12', name: 'Reviving Serum', description: 'Serum dengan formula konsentrat yang membantu mengembalikan vitalitas kulit. Diperkaya dengan bahan aktif untuk melembapkan, menutrisi, serta memperbaiki tekstur kulit, sehingga tampak lebih halus, segar, dan bercahaya.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/prosatu.png?updatedAt=1757745140080', price: 135000, shopeeUrl: shopeeStoreUrl },
    { id: '11', name: 'Bright Glow Night Cream', description: 'Krim malam yang diformulasikan untuk membantu mencerahkan kulit saat Anda tidur. Membantu menyamarkan kulit kusam, meratakan warna kulit, serta menjaga kelembapan agar kulit tampak lebih halus, cerah, dan bercahaya di pagi hari.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/pprosatu.png?updatedAt=1757743557773', price: 145000, shopeeUrl: shopeeStoreUrl },
    { id: '10', name: 'Bright Glow Sunscreen Whitening Spf 30', description: 'Tabir surya dengan SPF 30 yang tidak hanya melindungi kulit dari sinar UVA & UVB, tetapi juga membantu mencerahkan dan meratakan warna kulit. Teksturnya ringan, mudah meresap, dan nyaman untuk digunakan setiap hari.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/pprodua.png?updatedAt=1757743268078', price: 150000, shopeeUrl: shopeeStoreUrl },
    { id: '2', name: 'Bright Glow Package', description: 'Paket perawatan Bright Glow dirancang untuk mencerahkan dan menyamarkan kulit kusam. Dengan kombinasi facial wash, toner, night cream, dan sunscreen, rangkaian ini membantu menjaga kelembapan, melindungi kulit dari sinar matahari, serta memberikan tampilan kulit yang lebih segar, cerah, dan bercahaya alami.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/Screenshot%202025-09-13%20131939.png?updatedAt=1757744470644', price: 327000, shopeeUrl: shopeeStoreUrl },
    { id: '1', name: 'Acne Package', description: 'Paket perawatan lengkap khusus kulit berjerawat. Terdiri dari facial wash lembut, toner acne, night cream, dan sunscreen untuk membantu mengontrol minyak berlebih, menenangkan iritasi, serta mencegah jerawat baru muncul—tanpa membuat kulit kering.', category: 'Skincare', imageUrl: 'https://ik.imagekit.io/rlfrjbznm/Screenshot%202025-09-13%20130727.png?updatedAt=1757743954880', price: 264000, shopeeUrl: shopeeStoreUrl },
];

export const testimonials: Testimonial[] = [
    { id: 't1', name: 'Maria Dewi', quote: 'Masalah utama kulitku yaitu jerawat & bekasnya. Aku biasa treatment IPL dan Chemical Peeling. Setelah treatment di D&D, esok harinya kulitku lebih cerah, bekas jerawat pudar, & jerawat mulai sembuh. Kalau kalian punya masalah kulit saranku wajib ke Dermaluv & Dentaluv.', imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=600&auto=format&fit=crop' },
    { id: 't2', name: 'Aldo', quote: 'Gue Aldo, karyawan swasta. Gue punya bekas jerawat & bopeng menahun, pekerjaan outdoor bikin kulit jadi kusam dan kering. Jadi, gue memutuskan untuk treatment di D&D ambil treatment PRP. Sekarang kulit gue jauh lebih better. Pelayanannya sangat ramah & nyaman bikin gue pengen balik lagi.', imageUrl: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=400&h=600&auto=format&fit=crop' },
    { id: 't3', name: 'Lewi', quote: 'Sebagai acne fighter, aku punya banyak bekas jerawatan, komedo, & bruntusan. Akhirnya ketemu Dermaluv & Dentaluv & ambil treatment Chemical Peeling. Setelah beberapa kali treatment, bekas jerawat memudar & kulit jadi lebih halus. Pelayanan ramah & dokternya informatif banget treatment-nya!', imageUrl: 'https://images.unsplash.com/photo-1599842057874-37393e9342df?q=80&w=400&h=600&auto=format&fit=crop' }
];

export const beforeAfterEntries: BeforeAfterEntry[] = [
    {
        id: 'ba1',
        treatmentName: 'MELASMA TREATMENT',
        beforeUrl: 'https://images.unsplash.com/photo-1600986612889-f3a1f82f3a67?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1615161039708-d6b7de316024?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Mengurangi masalah pigmentasi pada kulit, flek hitam, kerutan, dan garis-garis halus pada wajah. Down Time: 1-2 hari.'
    },
    {
        id: 'ba3',
        treatmentName: 'PICO BLACK LASER',
        beforeUrl: 'https://images.unsplash.com/photo-1570282382398-386f79ed5453?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1596548438137-d21ea2c8237b?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Menghilangkan bekas jerawat, mengecilkan pori pori, dan meratakan warna kulit. Downtime: Tidak ada.'
    },
    {
        id: 'ba8',
        treatmentName: 'DNA SALMON',
        beforeUrl: 'https://images.unsplash.com/photo-1542152233-07d853f60292?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1587397203649-915355c5e0ac?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Merevitalisasi kulit, meremajakan kulit, mencerahkan dan membantu meningkatkan kelembaban kulit. Downtime: 3 hari.'
    },
    {
        id: 'ba12',
        treatmentName: 'P.R.P',
        beforeUrl: 'https://images.unsplash.com/photo-1570282382398-386f79ed5453?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1561421429-233c4695e117?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Mengurangi bopeng, scara/lubang bekas jerawat, membuat efek glowing pada kulit wajah, merangsang pertumbuhan kolagen dan melembabkan kulit. Downtime: 7 Hari.'
    },
    {
        id: 'ba13',
        treatmentName: 'ACNE CLEAR TREATMENT',
        beforeUrl: 'https://images.unsplash.com/photo-1551625810-305b325203cf?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1596548438137-d21ea2c8237b?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Mengatasi jerawat meradang, mengurangi kemerahan, dan mencegah timbulnya jerawat baru untuk kulit yang lebih bersih. Downtime: 2-3 hari.'
    },
    {
        id: 'ba14',
        treatmentName: 'TEETH WHITENING',
        beforeUrl: 'https://images.unsplash.com/photo-1619442089493-6c8cb2f4a6b2?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Mencerahkan warna gigi secara signifikan dalam satu kali kunjungan, menghilangkan noda akibat kopi, teh, dan rokok. Downtime: Tidak ada.'
    },
    {
        id: 'ba15',
        treatmentName: 'GLOWING SKIN BOOSTER',
        beforeUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1588701188448-8a0a3597d8ba?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Memberikan hidrasi mendalam pada kulit, membuat wajah tampak lebih cerah, segar, dan glowing seketika. Downtime: 1 hari.'
    },
    {
        id: 'ba16',
        treatmentName: 'ANTI-AGING INJECTION',
        beforeUrl: 'https://images.unsplash.com/photo-1559793749-e31a8a24555b?q=80&w=400&h=500&auto=format&fit=crop',
        afterUrl: 'https://images.unsplash.com/photo-1615161039708-d6b7de316024?q=80&w=400&h=500&auto=format&fit=crop',
        description: 'Manfaat: Mengurangi kerutan dan garis halus, mengencangkan kulit wajah, dan mengembalikan kekenyalan kulit agar tampak lebih muda. Downtime: 1-3 hari.'
    }
];

export const doctors: Doctor[] = [
  {
    id: 'd1',
    name: 'dr. Astrid',
    specialty: 'Aesthetic Dermatology',
    imageUrl: 'https://ik.imagekit.io/beurcllqj/20241123103426.jpg?updatedAt=1755237695200',
    bio: 'Dr. Astrid adalah seorang ahli estetika medis dengan lebih dari 10 tahun pengalaman, berfokus pada teknik peremajaan kulit non-invasif. Beliau berdedikasi untuk membantu pasien mencapai kulit yang cerah dan sehat melalui perawatan inovatif yang dirancang untuk hidrasi mendalam dan peningkatan kilau kulit.'
  },
  {
    id: 'd2',
    name: 'dr. Irin',
    specialty: 'Regenerative Medicine',
    imageUrl: 'https://ik.imagekit.io/beurcllqj/20250212103934.jpg?updatedAt=1755237695216',
    bio: 'Sebagai spesialis dalam kedokteran regeneratif, Dr. Irin memimpin dalam perawatan Platelet-Rich Plasma (PRP). Beliau memanfaatkan kekuatan penyembuhan alami tubuh untuk mengatasi berbagai masalah kulit, mulai dari bekas jerawat hingga tanda-tanda penuaan. Pendekatan holistiknya memastikan setiap pasien mendapatkan hasil yang tampak alami dan tahan lama.'
  },
  {
    id: 'd3',
    name: 'drg. Angle',
    specialty: 'Cosmetic Dentistry',
    imageUrl: 'https://ik.imagekit.io/beurcllqj/20240903102121.jpg?updatedAt=1755237695166',
    bio: 'Drg. Angle bersemangat membantu pasien mencapai senyum impian mereka. Dengan keahlian dalam kedokteran gigi kosmetik, beliau merancang transformasi senyum yang dipersonalisasi, menggabungkan veneer, pemutihan gigi, dan teknologi terbaru untuk hasil yang indah dan tahan lama.'
  }
];

export const clinics: Clinic[] = [
    {
        id: 'c1',
        name: 'D&D Clinic Pangkalpinang',
        location: ClinicLocationCategory.PANGKALPINANG,
        address: 'Jl. Jenderal Sudirman No. 123, Gabek, Pangkalpinang, Kepulauan Bangka Belitung 33111',
        phone: '081211112222',
        googleMapsUrl: 'https://maps.app.goo.gl/B4jW4rGj8Kj7hCjY6',
        imageUrl: 'https://ik.imagekit.io/rlfrjbznm/bg2.jpg?updatedAt=1757662432373'
    },
    {
        id: 'c2',
        name: 'D&D Clinic Kebumen',
        location: ClinicLocationCategory.KEBUMEN,
        address: 'Jl. Pahlawan No. 45, Bumirejo, Kebumen, Jawa Tengah 54311',
        phone: '081233334444',
        googleMapsUrl: 'https://maps.app.goo.gl/vLg6E1oZkFq5jHhZA',
        imageUrl: 'https://ik.imagekit.io/rlfrjbznm/bg1.jpg?updatedAt=1757662409959'
    }
];