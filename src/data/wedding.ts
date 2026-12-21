export interface CoupleMemberProfile {
  roleLabel: string;
  nickName: string;
  fullName: string;
  childOrder: string;
  parents: string;
  origin: string;
  instagramHandle: string;
  instagramUrl: string;
  image: string;
  images: string[];
}

export interface WeddingEvent {
  id: "akad" | "resepsi";
  title: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  address: string;
  startIso: string;
  endIso: string;
  mapsUrl: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "portrait" | "landscape";
  objectPosition?: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface WishItem {
  id: string;
  sender_name: string;
  message: string;
  created_at: string;
}

export const weddingConfig = {
  brandTitle: "Undangan Pernikahan Pawit & Novi",
  subtitle: "Kami mengundang Anda untuk menghadiri pernikahan kami",
  eventDateDisplay: "Minggu, 14 Maret 2027",
  // Target waktu hitung mundur (Waktu Indonesia Barat / UTC+7)
  eventTargetIso: "2027-03-14T08:00:00+07:00",

  couple: {
    shortTitle: "Pawit & Novi",
    groom: {
      roleLabel: "The Groom",
      nickName: "Pawit",
      fullName: "Pawit Kurniawan, S.T.",
      childOrder: "Putra pertama dari",
      parents: "Bapak Darsono & Ibu Alfiah",
      origin: "Jawa",
      instagramHandle: "@pawitkurniawan",
      instagramUrl: "https://instagram.com/",
      image: "/images/couple/groom-1.jpg",
      images: [
        "/images/couple/groom-1.jpg",
        "/images/couple/groom-2.jpg",
      ],
    } satisfies CoupleMemberProfile,
    bride: {
      roleLabel: "The Bride",
      nickName: "Novi",
      fullName: "Novi Afrianti, S.E.",
      childOrder: "Putri pertama dari",
      parents: "Bapak Hendra & Ibu Merianti",
      origin: "Palembang",
      instagramHandle: "@noviafrianti",
      instagramUrl: "https://instagram.com/",
      image: "/images/couple/bride-1.jpg",
      images: [
        "/images/couple/bride-1.jpg",
        "/images/couple/bride-2.jpg",
      ],
    } satisfies CoupleMemberProfile,
    heroIllustration: "/images/illustrations/cover-bg.jpg",
    visualFullImage: "/images/illustrations/couple-visual.jpg",
    closingIllustration: "/images/gallery/galeri-8.jpg",
  },

  greeting: {
    arabicBismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    salam: "Assalamu'alaikum Wr. Wb.",
    quranQuote:
      '"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang."',
    quranSource: "(QS. Ar-Rum: 21)",
    introText:
      "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:",
  },

  events: [
    {
      id: "akad",
      title: "AKAD NIKAH",
      dateLabel: "Minggu, 14 Maret 2027",
      timeLabel: "Pukul 08.00 - 09.00 WIB",
      venueName: "Kediaman Mempelai Wanita",
      address:
        "Dusun I, Desa Tugumulyo, Kecamatan Lempuing, Kabupaten OKI, Sumatera Selatan",
      startIso: "2027-03-14T08:00:00+07:00",
      endIso: "2027-03-14T09:00:00+07:00",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Desa+Tugumulyo+Kecamatan+Lempuing+Kabupaten+OKI+Sumatera+Selatan",
    },
    {
      id: "resepsi",
      title: "RESEPSI PERNIKAHAN",
      dateLabel: "Minggu, 14 Maret 2027",
      timeLabel: "Pukul 10.00 WIB - Selesai",
      venueName: "Kediaman Mempelai Wanita",
      address:
        "Dusun I, Desa Tugumulyo, Kecamatan Lempuing, Kabupaten OKI, Sumatera Selatan",
      startIso: "2027-03-14T10:00:00+07:00",
      endIso: "2027-03-14T16:00:00+07:00",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Desa+Tugumulyo+Kecamatan+Lempuing+Kabupaten+OKI+Sumatera+Selatan",
    },
  ] satisfies WeddingEvent[],

  location: {
    venueName: "Kediaman Mempelai Wanita",
    fullAddress:
      "Dusun I, Desa Tugumulyo, Kecamatan Lempuing, Kabupaten OKI, Sumatera Selatan",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Desa+Tugumulyo+Kecamatan+Lempuing+Kabupaten+OKI+Sumatera+Selatan",
    // Ganti URL embed Google Maps dengan titik lokasi acara yang sebenarnya
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Jembatan%20Ampera%20Palembang&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },

  gallery: [
    {
      id: "g1",
      src: "/images/gallery/galeri-1.jpg",
      alt: "Pawit dan Novi dalam busana adat Palembang Aesan Gede berdiri beriringan",
      caption: "Adat Palembang — Aesan Gede",
      aspect: "portrait",
      objectPosition: "50% 45%",
    },
    {
      id: "g2",
      src: "/images/gallery/galeri-7.jpg",
      alt: "Pawit dan Novi tersenyum di taman asri",
      caption: "Momen Taman — Senyum Bahagia",
      aspect: "landscape",
      objectPosition: "50% 75%",
    },
    {
      id: "g3",
      src: "/images/gallery/galeri-5.jpg",
      alt: "Pawit dan Novi di taman dengan gaun putih dan jas hitam",
      caption: "Kasih Sepanjang Masa",
      aspect: "portrait",
      objectPosition: "50% 55%",
    },
    {
      id: "g4",
      src: "/images/gallery/galeri-3.jpg",
      alt: "Pawit dan Novi dalam balutan busana adat emas Aesan Gede",
      caption: "Kemegahan Adat Palembang",
      aspect: "landscape",
      objectPosition: "50% 72%",
    },
    {
      id: "g5",
      src: "/images/gallery/galeri-2.jpg",
      alt: "Potret formal adat Aesan Gede Pawit dan Novi",
      caption: "Potret Agung Palembang",
      aspect: "portrait",
      objectPosition: "50% 55%",
    },
    {
      id: "g6",
      src: "/images/gallery/galeri-9.jpg",
      alt: "Pawit dan Novi tersenyum bahagia di taman dengan gaun putih dan jas hitam",
      caption: "Langkah Menuju Halal",
      aspect: "portrait",
      objectPosition: "50% 52%",
    },
    {
      id: "g7",
      src: "/images/gallery/galeri-6.jpg",
      alt: "Pawit dan Novi duduk santai di kursi taman",
      caption: "Kisah Bahagia Kami",
      aspect: "portrait",
      objectPosition: "50% 60%",
    },
    {
      id: "g8",
      src: "/images/gallery/galeri-4.jpg",
      alt: "Pawit dan Novi bersimpuh serasi dalam busana songket Palembang",
      caption: "Harmoni Adat & Cinta",
      aspect: "landscape",
      objectPosition: "50% 78%",
    },
  ] satisfies GalleryPhoto[],

  gifts: {
    bankAccounts: [
      {
        id: "bca",
        bankName: "Bank BCA",
        accountNumber: "[0000-0000-00]",
        accountHolder: "[a.n. Pawit / Novi]",
      },
    ] satisfies BankAccount[],
    shippingGift: {
      title: "Alamat Pengiriman Kado",
      recipientName: "[Nama Penerima — Pawit / Novi]",
      address: "[Alamat Lengkap Pengiriman Kado, No. Rumah, Kecamatan, Kota]",
    },
  },

  closing: {
    title: "TERIMA KASIH",
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami berdua.",
    signOff: "Kami yang berbahagia,",
    shareMessage:
      "Assalamu'alaikum Wr. Wb. Dengan memohon rahmat Allah SWT, kami mengundang Anda menghadiri pernikahan Pawit & Novi pada Minggu, 14 Maret 2027. Buka undangan digital kami di:",
  },

  music: {
    src: "/music/Banda%20Neira%20-%20Sampai%20Jadi%20Debu%20(Official%20Lyric%20Video)_%20Album%20Yang%20Patah%20Tumbuh%2C%20Yang%20Hilang%20Berganti.mp3",
    title: "Banda Neira — Sampai Jadi Debu",
    startOffsetSeconds: 5.05,
  },

  initialWishes: [
    {
      id: "sample-1",
      sender_name: "Keluarga Besar Palembang",
      message:
        "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga menjadi keluarga sakinah, mawaddah, warahmah.",
      created_at: "2026-12-01T09:00:00+07:00",
    },
    {
      id: "sample-2",
      sender_name: "Sahabat Jawa & Nusantara",
      message:
        "Selamat menempuh hidup baru Pawit & Novi! Semoga selalu diberkahi kebahagiaan dan langgeng hingga akhir hayat.",
      created_at: "2026-12-02T14:30:00+07:00",
    },
  ] satisfies WishItem[],
};
