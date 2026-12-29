export type IndustryMedia = {
  video: string;
  image: string;
  source: string;
};

export const industryMedia: Record<string, IndustryMedia> = {
  education: {
    // Download the selected video and save it as:
    // /public/assets/industries/education/hero.mp4
    video: "/assets/industries/education/hero.mp4",

    // Direct image URL — can also be downloaded locally later.
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2400&q=85",

    // Video source:
    source:
      "https://coverr.co/videos/welcome-back-to-school-classrooms-first-lesson",
  },

  agriculture: {
    video: "/assets/industries/agriculture/hero.mp4",

    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=2400&q=85",

    // Aerial farming footage
    source:
      "https://coverr.co/videos/farming-fields-w6sspugcpx",
  },

  ecommerce: {
    video: "/assets/industries/ecommerce/hero.mp4",

    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2400&q=85",

    source:
      "https://coverr.co/videos/secure-online-shopping-experience",
  },

  "professional-services": {
    video: "/assets/industries/professional-services/hero.mp4",

    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2400&q=85",

    source:
      "https://www.pexels.com/video/business-professionals-engaged-in-office-discussion-37068286/",
  },

  startups: {
    video: "/assets/industries/startups/hero.mp4",

    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2400&q=85",

    source:
      "https://www.pexels.com/video/a-group-of-people-in-a-business-meeting-6774254/",
  },

  healthcare: {
    video: "/assets/industries/healthcare/hero.mp4",

    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2400&q=85",

    source:
      "https://www.pexels.com/search/videos/technology%20in%20healthcare/",
  },

finance: {
  video: "/assets/industries/finance/hero.mp4",

  image:
    "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=2400&q=85",

  source:
    "https://www.pexels.com/video/financial-trading-chart-on-computer-screen-38725025/",
},

  smes: {
    video: "/assets/industries/smes/hero.mp4",

    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=2400&q=85",

    source:
      "https://www.pexels.com/search/videos/small%20business%20owner/",
  },
};