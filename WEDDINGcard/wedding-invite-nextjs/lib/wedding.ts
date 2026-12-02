export type WeddingEvent = {
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
};

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position for cropping, e.g. "50% 40%". */
  focus?: string;
};

export type WeddingDay = {
  date: string;
  title: string;
  events: WeddingEvent[];
};

export const wedding = {
  couple: {
    groom: "Rohit",
    bride: "Bhavya",
  },
  invocation: "ॐ श्री गणेशाय नमः",
  blessingSubtitle: "WITH THE BLESSINGS OF OUR ELDERS",
  hashtag: "#RohitWedsBhavya",
  dates: {
    label: "10 & 11 December 2026",
    countdownTo: "2026-12-10T11:00:00+05:30",
  },
  venue: {
    name: "Achrol Bagh, Jaipur",
    address: "Achrol, NH-248 (Delhi–Jaipur Highway), Jaipur, Rajasthan 303002",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Achrol+Bagh+Jaipur",
  },
  contact: {
    whatsapp: "919876543210",
    email: "namaste@rohitwedsbhavya.in",
    instagram: "https://www.instagram.com/explore/tags/rohitwedsbhavya/",
  },
  music: "/audio/rajasthani.mp3",
  familyInvitation:
    "With hearts full of gratitude and joy, the families of Rohit & Bhavya warmly invite you to share in our sacred rituals, royal festivities, and timeless memories in the Pink City.",
  images: {
    hero: "/images/meet.png",
    eventBackdrops: ["/images/waiting.png", "/images/climbing.png"],
    mandala: "/images/mandala.jpg",
    puppetBride: "/images/puppet-bride.webp",
    puppetGroom: "/images/puppet-groom.webp",
    cornerAccent: "/images/jharokha-corner-accent.png",
    toran: "/images/jharokha-toran-divider.png",
    scrapbook: "/images/scrapbook-frame.webp",
  },
  // Couple photo carousel. Extract your photos into public/images/couple/ and add one line per photo.
  gallery: [
    {
      src: "/images/couple/couple-01.jpg",
      alt: "Rohit and Bhavya smiling at each other, Rohit in a violet embroidered kurta and Bhavya in a red and gold saree",
      caption: "Where it all begins",
    },
    {
      src: "/images/couple/couple-02.jpg",
      alt: "Rohit and Bhavya standing close together, laughing, in front of ivory curtains",
      caption: "Two hearts, one story",
    },
    {
      src: "/images/couple/childhood-01.jpg",
      alt: "A boy and a girl sitting close and smiling at each other, black and white childhood photograph",
      caption: "Once upon a childhood",
      focus: "50% 54%",
    },
  ] satisfies GalleryPhoto[],
  days: [
    {
      date: "10 December 2026",
      title: "Day I · Sunlit Courtyards & Starlit Melodies",
      events: [
        {
          title: "Mehendi",
          date: "10 December 2026",
          time: "11:00 AM",
          venue: "Bagh Courtyard, Achrol Bagh, Jaipur",
          description:
            "Lush henna artistry, folk melodies, marigold garlands, and sunlit refreshments beneath royal arches.",
        },
        {
          title: "Tilak",
          date: "10 December 2026",
          time: "1:00 PM",
          venue: "Royal Durbar Lawn, Achrol Bagh, Jaipur",
          description:
            "Sacred auspicious blessings, traditional ceremonial greetings, and warm family fellowship.",
        },
        {
          title: "Haldi",
          date: "10 December 2026",
          time: "2:00 PM",
          venue: "Jharokha Terrace, Achrol Bagh, Jaipur",
          description:
            "Fragrant turmeric and sandalwood rituals bathed in golden sunlight, rose petals, and joyful laughter.",
        },
        {
          title: "Sangeet",
          date: "10 December 2026",
          time: "7:30 PM",
          venue: "Grand Palace Pavilion, Achrol Bagh, Jaipur",
          description:
            "An evening of choreographed performances, music, and celebratory dance under starlit Jaipur skies.",
        },
      ],
    },
    {
      date: "11 December 2026",
      title: "Day II · Sacred Vows & Royal Gala",
      events: [
        {
          title: "Pheras",
          date: "11 December 2026",
          time: "4:30 PM",
          venue: "Sacred Mandap Courtyard, Achrol Bagh, Jaipur",
          description:
            "Vedic chants, sacred fire, and seven eternal vows as Rohit and Bhavya begin their journey as one.",
        },
        {
          title: "Reception",
          date: "11 December 2026",
          time: "8:30 PM",
          venue: "Sheesh Mahal Gardens, Achrol Bagh, Jaipur",
          description:
            "A regal banquet celebrating the newlyweds with champagne toasts, classical melodies, and royal hospitality.",
        },
      ],
    },
  ] satisfies WeddingDay[],
  hospitality: [
    {
      title: "Winter Evening Attire",
      body: "Crisp sunny afternoons and chilly desert nights—keep a warm pashmina or shawl handy.",
    },
    {
      title: "Seamless Arrivals",
      body: "Dedicated valet parking and hospitality desk ready at the main courtyard gates.",
    },
    {
      title: "Jaipur in December",
      body: "Crisp days and chilly evenings; carry a shawl for night functions. Valet parking is available.",
    },
  ],
};

export const weddingEvents = wedding.days.flatMap((day) => day.events);
