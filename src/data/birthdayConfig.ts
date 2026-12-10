export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  dateLabel: string;
  note: string;
  themeColor: string;
  motif: 'cat' | 'rain' | 'guitar' | 'space' | 'flowers' | 'star' | 'icecream' | 'scooter';
  rotation: number;
}

export interface BalloonWish {
  id: string;
  color: string;
  highlightColor: string;
  label: string;
  message: string;
  emoji: string;
}

export interface ConstellationStar {
  id: string;
  title: string;
  subtitle: string;
  wish: string;
  x: number;
  y: number;
  icon: 'cat' | 'rain' | 'guitar' | 'space' | 'flowers' | 'heart';
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  emoji: string;
  tag: string;
}

export const birthdayConfig = {
  // =========================================================
  // 1. HINI'S BASIC DETAILS
  // =========================================================
  recipientName: 'Hini',
  recipientNickname: 'My Favorite Human',
  senderName: 'Your Mano',
  birthdayDate: 'December 11',
  heroEyebrow: 'A Lavender Scrapbook Made For My Best Friend',
  heroTitle: 'Happy Birthday,',
  heroSubtitle:
    'To an incredible friend who loves lilies, rainy days, cozy corners, cuddly cats, guitar melodies, endless playlists, cosmic wonders, mango ice cream, and getting lost in comics and novels.',

  // =========================================================
  // 2. DEDICATED SONG
  // =========================================================
  music: {
    audioSrc: '/music/blue-yung-kai.mp3',
    songTitle: 'Blue (Yung Kai)',
    artistName: 'Dedicated to Hini',
    enableRainAmbienceByDefault: false,
  },

  // =========================================================
  // 3. "MY FAVORITE HUMAN" (ME & HINI DUO) + 12-PHOTO SCRAPBOOK
  // =========================================================
  favoriteHumanPhoto: {
    src: '/photos/both-1.jpg',
    secondarySrc: '/photos/both-2.jpg',
    title: 'My Favorite Human',
    caption: 'Me & Hini · Best Friends',
    secondaryCaption: 'Partners in Chaos 💜',
    note: "From our first awkward conversations to endless talks, Ferris wheel adventures, rainy scooter rides, beachside walks, little seashells, cozy café visits, flower bouquet making, and capturing beautiful moments at the park every memory holds a special place in my heart. I'm grateful for all the little adventures, silly laughs, and ordinary days that became extraordinary memories. No matter where life takes us, I'll always cherish these chapters of our friendship. So glad our paths crossed, Hini! 💜",
  },
  galleryTitle: 'Our Friendship & Hini Scrapbook',
  photos: [
    {
      id: 'p1',
      src: '/photos/her-1.jpg',
      caption: 'That gorgeous smile of yours',
      dateLabel: 'Hini · 01',
      note: 'Effortlessly pretty every single time you smile.',
      themeColor: '#c084fc',
      motif: 'flowers',
      rotation: -3.5,
    },
    {
      id: 'p2',
      src: '/photos/cat-1.jpg',
      caption: 'Hini & her purry little buddy',
      dateLabel: 'Hini + Kitty',
      note: 'Look how happy you look with a kitty in your arms!',
      themeColor: '#a78bfa',
      motif: 'cat',
      rotation: 3,
    },
    {
      id: 'p3',
      src: '/photos/her-2.jpg',
      caption: 'Main character energy 💜',
      dateLabel: 'Hini · 02',
      note: 'Literally glowing without even trying.',
      themeColor: '#e879f9',
      motif: 'star',
      rotation: -2,
    },
    {
      id: 'p4',
      src: '/photos/guitar-1.jpg',
      caption: 'You look top with that uke 🎶',
      dateLabel: 'Hini + Uke',
      note: 'Just you and your uke, pure cozy vibes and melodies.',
      themeColor: '#f472b6',
      motif: 'guitar',
      rotation: 3.5,
    },
    {
      id: 'p5',
      src: '/photos/her-3.jpg',
      caption: 'So effortlessly pretty ✨',
      dateLabel: 'Hini · 03',
      note: 'One of the best pictures of you!',
      themeColor: '#c4b5fd',
      motif: 'flowers',
      rotation: -3,
    },
    {
      id: 'p6',
      src: '/photos/cat-2.jpg',
      caption: 'Two cuties in one frame 🐱',
      dateLabel: 'Hini + Kitty',
      note: 'You + a cat = instant serotonin boost.',
      themeColor: '#93c5fd',
      motif: 'cat',
      rotation: 2.5,
    },
    {
      id: 'p7',
      src: '/photos/her-4.jpg',
      caption: 'Radiant like the moon 🌙',
      dateLabel: 'Hini · 04',
      note: 'Never forget how breathtaking you truly are.',
      themeColor: '#d8b4fe',
      motif: 'space',
      rotation: -2.5,
    },
    {
      id: 'p8',
      src: '/photos/her-5.jpg',
      caption: 'Sweetest soul alive',
      dateLabel: 'Hini · 05',
      note: 'Always bringing warmth and laughter wherever you go.',
      themeColor: '#f0abfc',
      motif: 'icecream',
      rotation: 3,
    },
    {
      id: 'p9',
      src: '/photos/cat-3.jpg',
      caption: 'Soft purrs & cozy smiles',
      dateLabel: 'Hini + Kitty',
      note: 'Nothing sweeter than you hanging out with a kitty!',
      themeColor: '#a855f7',
      motif: 'cat',
      rotation: -3.5,
    },
    {
      id: 'p10',
      src: '/photos/her-6.jpg',
      caption: 'Pretty inside & out 🌸',
      dateLabel: 'Hini · 06',
      note: 'A face made for smiles and a heart made of gold.',
      themeColor: '#fb7185',
      motif: 'flowers',
      rotation: 2,
    },
    {
      id: 'p11',
      src: '/photos/her-7.jpg',
      caption: 'Golden hour perfection',
      dateLabel: 'Hini · 07',
      note: 'Even the sunlight tries to keep up with your glow.',
      themeColor: '#c084fc',
      motif: 'star',
      rotation: -2,
    },
    {
      id: 'p12',
      src: '/photos/her-8.jpg',
      caption: 'Happy Birthday, Gorgeous!',
      dateLabel: 'Hini · 08',
      note: 'Here’s to another unforgettable year of you shining bright!',
      themeColor: '#818cf8',
      motif: 'flowers',
      rotation: 3,
    },
  ] as GalleryPhoto[],

  // =========================================================
  // 3B. OUR FRIENDSHIP TIMELINE (Full Chronological Story)
  // =========================================================
  timelineTitle: 'Our Friendship Timeline',
  timelineSubtitle: 'Every little chapter from Aug 21 to today, so glad I got a friend like you.',
  timeline: [
    {
      id: 't1',
      date: 'Aug 21',
      title: 'First Meeting',
      description: 'Where our little story began, and I’m so glad it brought a friend like you.',
      emoji: '💜',
      tag: 'Chapter 01',
    },
    {
      id: 't2',
      date: 'Aug 22',
      title: 'Sweet Home',
      description: 'A comic recommendation that started a whole friendship.',
      emoji: '📚',
      tag: 'Chapter 02',
    },
    {
      id: 't3',
      date: 'Aug 24',
      title: 'Corridor Meeting',
      description: 'Our conversation unexpectedly interrupted by a professor, still makes me smile!',
      emoji: '🏫',
      tag: 'Chapter 03',
    },
    {
      id: 't4',
      date: 'Aug 27',
      title: 'Hackathon',
      description: 'Celebrating your awesome first-prize achievement!',
      emoji: '🏆',
      tag: 'Chapter 04',
    },
    {
      id: 't5',
      date: 'Aug 28',
      title: 'Endless Conversations',
      description: 'From learning English to talking about almost everything.',
      emoji: '🌙',
      tag: 'Chapter 05',
    },
    {
      id: 't6',
      date: 'Oct 7',
      title: 'Shopping & Lunch',
      description: 'You helped me get the symposium shield done, took me out for food, and we shopped for return gifts.',
      emoji: '🛍️',
      tag: 'Chapter 06',
    },
    {
      id: 't7',
      date: 'Oct 10',
      title: 'College Expo',
      description: 'Exploring things together and making memories.',
      emoji: '🎪',
      tag: 'Chapter 07',
    },
    {
      id: 't8',
      date: 'Oct 10',
      title: 'Ferris Wheel',
      description: 'A little fear, a little adventure, and a beautiful memory.',
      emoji: '🎡',
      tag: 'Chapter 08',
    },
    {
      id: 't9',
      date: 'Oct 10',
      title: 'Pondicherry Beach',
      description: 'An unforgettable evening by the sea.',
      emoji: '🌊',
      tag: 'Chapter 09',
    },
    {
      id: 't10',
      date: 'Oct 12',
      title: 'Ice Cream & KFC',
      description: 'Sweet treats and even sweeter memories.',
      emoji: '🍦',
      tag: 'Chapter 10',
    },
    {
      id: 't11',
      date: 'Oct 14',
      title: 'The Two Seashells',
      description: 'Two little treasures you searched for and I kept.',
      emoji: '🐚',
      tag: 'Chapter 11',
    },
    {
      id: 't12',
      date: 'Oct 16',
      title: 'Rainy Day Adventure',
      description: 'A little rain made the day even more memorable.',
      emoji: '🌧️',
      tag: 'Chapter 12',
    },
    {
      id: 't13',
      date: 'Oct 16',
      title: 'Gift Shopping',
      description: 'Shopping for your friend’s gift and spending time together on a rainy day.',
      emoji: '🎁',
      tag: 'Chapter 13',
    },
    {
      id: 't14',
      date: 'Oct 18',
      title: 'Beachside Walk',
      description: 'A day of long walks and meaningful moments.',
      emoji: '🤍',
      tag: 'Chapter 14',
    },
    {
      id: 't15',
      date: 'Oct 29',
      title: 'Shooting Day',
      description: 'Attending the shoot together, followed by ice cream, café, and beach.',
      emoji: '🎬',
      tag: 'Chapter 15',
    },
    {
      id: 't16',
      date: 'Oct 29',
      title: 'Café & Beach',
      description: 'Little joys in the middle of a hectic day.',
      emoji: '☕',
      tag: 'Chapter 16',
    },
    {
      id: 't17',
      date: 'Nov 4',
      title: 'Flower Bouquet Making',
      description: 'Wrapping a bouquet together while I fed you as you worked.',
      emoji: '💐',
      tag: 'Chapter 17',
    },
    {
      id: 't18',
      date: 'Nov 10',
      title: 'Park & Photography',
      description: 'Beautiful pictures and a lovely day at the park.',
      emoji: '🌳',
      tag: 'Chapter 18',
    },
    {
      id: 't19',
      date: 'Nov 13–14',
      title: 'Meeting Luffy',
      description: 'A fluffy little memory to cherish.',
      emoji: '🐈',
      tag: 'Chapter 19',
    },
    {
      id: 't20',
      date: 'Bus Ride Memory',
      title: 'The Notebook Movie',
      description: 'Watching The Notebook movie together on the bus while travelling, something little yet unforgettable. So glad I got a friend like you.',
      emoji: '🚌',
      tag: 'Chapter 20',
    },
    {
      id: 't21',
      date: 'Dec 11 · Today',
      title: 'Happy Birthday, Hini!',
      description: 'So glad I got a friend like you, wishing you the brightest year ahead!',
      emoji: '🎂',
      tag: 'Today',
    },
  ] as TimelineItem[],

  // =========================================================
  // 3C. LITTLE THROWBACK VIDEO BOX
  // =========================================================
  throwbackVideo: {
    title: 'A Little Throwback 🎞️',
    subtitle: 'Press play on our favorite little clips, moments that always bring a smile.',
    clips: [
      {
        id: 'v1',
        src: '/videos/throwback-1.mp4',
        caption: 'Little Throwback · Clip 01',
      },
      {
        id: 'v2',
        src: '/videos/throwback-2.mp4',
        caption: 'Little Throwback · Clip 02',
      },
      {
        id: 'v3',
        src: '/videos/throwback-3.mp4',
        caption: 'Little Throwback · Clip 03',
      },
      {
        id: 'v4',
        src: '/videos/throwback-4.mp4',
        caption: 'Little Throwback · Clip 04',
      },
    ],
  },

  // =========================================================
  // 4. POP-IT COMPLIMENT BALLOONS
  // =========================================================
  balloonsTitle: 'Pop the Balloons for Sweet Notes!',
  balloonsSubtitle:
    "Since I'm not always good at expressing things, I hid a few of my thoughts about you inside these balloons.",
  balloons: [
    {
      id: 'b1',
      color: '#c084fc',
      highlightColor: '#f3e8ff',
      label: 'Balloon #1',
      emoji: '🌸',
      message: 'You are sooooo prettty',
    },
    {
      id: 'b2',
      color: '#a855f7',
      highlightColor: '#e9d5ff',
      label: 'Balloon #2',
      emoji: '✨',
      message: 'You are genuinely gorgeous, never forget it!',
    },
    {
      id: 'b3',
      color: '#f472b6',
      highlightColor: '#fce7f3',
      label: 'Balloon #3',
      emoji: '💜',
      message: 'Your smile can literally fix any bad day!',
    },
    {
      id: 'b4',
      color: '#818cf8',
      highlightColor: '#e0e7ff',
      label: 'Balloon #4',
      emoji: '🐱',
      message: 'Cutest best friend in the entire galaxy!',
    },
    {
      id: 'b5',
      color: '#d946ef',
      highlightColor: '#fae8ff',
      label: 'Balloon #5',
      emoji: '💐',
      message: 'You bloom brighter than a field of lavender lilies!',
    },
    {
      id: 'b6',
      color: '#fbbf24',
      highlightColor: '#fef3c7',
      label: 'Balloon #6',
      emoji: '🥭',
      message: 'Sweeter than a scoop of mango ice cream!',
    },
    {
      id: 'b7',
      color: '#fb7185',
      highlightColor: '#ffe4e6',
      label: 'Balloon #7',
      emoji: '🦋',
      message: 'Effortlessly stunning & endlessly kind!',
    },
    {
      id: 'b8',
      color: '#a78bfa',
      highlightColor: '#ede9fe',
      label: 'Balloon #8',
      emoji: '👑',
      message: 'Best friend ever, lucky to have you in my corner!',
    },
  ] as BalloonWish[],

  // =========================================================
  // 5. SPACE, MOON & STARS + BEAUTY TRIBUTE
  // =========================================================
  spaceTitle: 'Under the Lavender Moon & Stars',
  spaceSubtitle:
    'Tap any star in your constellation, and read the reminder written right in the center of your sky.',
  beautyTributeTitle: 'Just In Case You Forgot Today…',
  beautyTributeMessage:
    'Hini, you are genuinely so beautiful not only in the way your eyes light up when you laugh or how stunning you look every single day, but in how kind, funny, loyal, and warm your heart is. Everything honestly feels brighter just having a friend like you around. 🫂❤️',
  stars: [
    {
      id: 's1',
      title: 'Raindrop Calm',
      subtitle: 'Peaceful magic',
      wish: 'Just like lavender rain washing the sky clean, your presence brings instant comfort everywhere you go.',
      x: 16,
      y: 34,
      icon: 'rain',
    },
    {
      id: 's2',
      title: 'Guitar Melody',
      subtitle: 'Sweetest rhythm',
      wish: 'Every hangout with you plays back like a favorite acoustic song on a late rainy evening.',
      x: 34,
      y: 66,
      icon: 'guitar',
    },
    {
      id: 's3',
      title: 'Pretty Kitty Energy',
      subtitle: 'Cute & iconic',
      wish: 'Cozy, adorable, a tiny bit sassy when annoyed, and completely lovable, 100% you!',
      x: 50,
      y: 26,
      icon: 'cat',
    },
    {
      id: 's4',
      title: 'Moonlight Glow',
      subtitle: 'Radiant beauty',
      wish: 'Even among a million stars, you’re the brightest spark in the room.',
      x: 68,
      y: 62,
      icon: 'space',
    },
    {
      id: 's5',
      title: 'Forever Lilies',
      subtitle: 'Friendship in bloom',
      wish: 'No matter how many birthdays pass, I’ll always be cheering for you as your friend from the front row.',
      x: 84,
      y: 32,
      icon: 'flowers',
    },
  ] as ConstellationStar[],

  // =========================================================
  // 6. THE LETTER TO HINI (FROM MANO)
  // =========================================================
  letter: {
    mailboxLabel: 'Special Delivery • For Hiniii',
    envelopeTo: 'To my dear friend Hiniii,',
    envelopeFrom: 'From Mano',
    greeting: 'Dear Hiniii,',
    paragraphs: [
      "Who would've thought that a simple conversation in college would lead to so many conversations, random adventures, silly moments, and beautiful memories?",
      "Looking back, I'm really glad our paths crossed. From our initial awkward conversations to sharing comics, recommending songs, talking about random things, and having endless late night conversations, somewhere along the way, you became a really special friend to me.",
      "I'll always remember our Ferris wheel adventure, the Pondicherry beach, our rainy scooter rides, ice cream stops, café hangouts, and those little walks. The two seashells you searched for and gave me, the day we wrapped a flower bouquet together, taking pictures of you at the park, and meeting Luffy, even the smallest moments mean a lot to me.",
      'And the little things you do without even realizing how much they mean.',
      "I know there have been times when I've annoyed you, misunderstood you, or made things unnecessarily complicated. I'm sorry for those moments. I'm still learning to be a better friend, to understand you better, and to respect your feelings.",
      "I hope life gives you everything you've ever wished for, a room filled with your favorite novels and comics, endless mango ice cream, beautiful lilies, cozy rainy evenings, fluffy cats, peaceful guitar melodies, and countless nights beneath a sky full of stars.",
      "I hope you get to travel to the places you've dreamed of, learn the things you've always wanted to, write beautiful songs, achieve your goals, and tick off everything on your bucket list. Most importantly, I hope you find happiness, peace, and people who genuinely appreciate you for who you are.",
      'Never lose that little part of you that gets excited about flowers, music, cats, beautiful skies, and all the simple things in life.',
      "No matter where life takes us, I'll always be grateful for the memories we've made. And hopefully, there are many more rainy rides, beach walks, ice cream stops, and random adventures waiting for us.",
      "Thank you for being you, Hiniii. I'm really glad I got to know you, and I'm lucky to have a friend like you.",
      'May this new chapter of your life be filled with happiness, beautiful surprises, peaceful days, endless laughter, and everything your heart wishes for.',
      'Happiest Birthday, Hiniii! 💜',
    ],
    closing: 'With lots of care and warm wishes,',
    signature: 'Your Mano',
    postscript: '',
  },
};
