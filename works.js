/*
  YOUR CONTENT LIVES HERE. Edit this file, save, refresh the page.

  SITE: your name, role, tagline and contact email.

  WORKS: one { ... } block per work, newest first. Fields:
    title        (required) the name of the work
    description  (optional) longer text shown when the work is opened
    category     one of: "video", "web", "code", "photo", "drawing", "other"
    media        (optional) what to show. Any of:
                   - a file you put in the media folder, e.g. "media/poster.jpg" or "media/clip.mp4"
                   - a YouTube link, e.g. "https://youtu.be/dQw4w9WgXcQ"
                   - an Imgur link, e.g. "https://imgur.com/AbCd123"
                   - any direct image or .mp4 link
    link         (optional) an outside page, e.g. a GitHub repo or live website

  Example (remove the // at the start of each line to use it):

  // {
  //   title: "Campus open day reel",
  //   description: "30-second reel for the open day.",
  //   category: "video",
  //   media: "https://youtu.be/dQw4w9WgXcQ",
  //   link: "https://example.com",
  // },
*/

const SITE = {
  name: "Alex Silva",
  role: "Graphic Designer",
  tagline: "I take photos, draw, animate and build websites. Usually all at the same time.",
  email: "pedroslim2@gmail.com",
};

const WORKS = [
  {
    title: "Bug",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/bug.jpeg", // update to your exact folder + extension
    link: ""
  },

    {
    title: "Kato.8 Studios Logo",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/octo1.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Illustration for a poster",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/book.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Banner for Kato.8 Studios",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/octo3.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Character design inspired by the Soul Eater art style",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/souleater.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Banner for Kato.8 Studios",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/octo4.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Card for Kato.8 Studios",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/octo2.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Card back design Kato.8 Studios",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/octo7.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Old logo design Kato.8 Studios",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/octo6.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Character illustration",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/bunny.png", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Halloween illustration",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/logo twitch.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Character illustration",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/crow.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Pool panflet",
    description: "",
    category: "UI Design", // or "drawing", "other", etc.
    media: "media/cartaz.jpg", // update to your exact folder + extension
    link: "media/Cartaz_pap.pdf"
  },

  {
    title: "Pool logo design",
    description: "",
    category: "UI Design", // or "drawing", "other", etc.
    media: "media/poollogo.png", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Pool card design",
    description: "",
    category: "UI Design", // or "drawing", "other", etc.
    media: "media/cards.png", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Tourism poster design",
    description: "",
    category: "UI Design", // or "drawing", "other", etc.
    media: "media/poster.jpg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Image Editing",
    description: "",
    category: "photo", // or "drawing", "other", etc.
    media: "media/zombie.png", // update to your exact folder + extension
    link: ""
  },

    {
    title: "Personal illustration",
    description: "",
    category: "illustration", // or "drawing", "other", etc.
    media: "media/fatty.jpeg", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Emoji animation for Kato.8 Studios",
    description: "",
    category: "video", // or "drawing", "other", etc.
    media: "media/emoji.mp4", // update to your exact folder + extension
    link: ""
  },

  {
    title: "Recipe webpage",
    description: "",
    category: "code", // or "drawing", "other", etc.
    media: "media/website2.png", // update to your exact folder + extension
    link: "https://github.com/Jejwastaken/Recipe-page"
  },

  {
    title: "Coding the Mastermind game in C++",
    description: "",
    category: "code", // or "drawing", "other", etc.
    media: "media/mastermind.png", // update to your exact folder + extension
    link: "https://github.com/Jejwastaken/Mastermind"
  },

  {
    title: "Coding a Space Shooter game in C#",
    description: "",
    category: "code", // or "drawing", "other", etc.
    media: "media/space shooter.jpeg", // update to your exact folder + extension
    link: "https://github.com/Jejwastaken/Space-Shooter"
  },
];
