/* ALL TEXT LIVES HERE. Edit the words between quotes. Keep the commas and quotes. */
window.SITE = {
  name: "SALOME KEGHOSHVILI",
  contact: { linkedin: "https://www.linkedin.com/in/salome-keghoshvili-002949453/", email: "kegoshvilisalome4@gmail.com" },
  pages: {
    home: { file: "index.html", nav: "Home", kind: "home",
      title: "Welcome to my little creative universe",
      role: "Communication & Marketing Student",
      intro: "Turning ideas into stories, creativity into communication, and everyday moments into meaningful experiences. A Communication & Marketing student at Caucasus University, curious about PR, digital marketing, social media, branding and visual storytelling.",
      portrait: "assets/images/portrait.jpg",
      notes: ["hello!", "PR \u2022 Marketing \u2022 Content"] },

    closet: { file: "closet.html", nav: "Closet", kind: "grid", title: "Salome's Closet", sub: "Click a hanger to learn about me.",
      sections: [{ items: [
        { icon: "\u{1F9E5}", label: "The Blazer", color: "#e8a5b8", title: "Education & direction", text: "Second-year Communication (Public Relations) student at Caucasus University, Caucasus School of Media (CSM), since 2025. Interested in PR, digital marketing, social media, content creation, branding, advertising and visual communication." },
        { icon: "\u{1F45A}", label: "The Creative Top", color: "#f4b6c9", title: "What I love working on", text: "PR, digital marketing, content creation, branding and social media." },
        { icon: "\u{1FA70}", label: "The Dance Outfit", color: "#c9a7e8", title: "Dance & leadership", text: "About 15 years of Georgian dance, around 2 years of choreography and teaching with children, amateurs and adults 18+." },
        { icon: "\u{1F9F3}", label: "The Travel Outfit", color: "#f7cbd7", title: "Nine countries", text: "Turkey, Poland, North Macedonia, Bulgaria, Romania, Greece, Ukraine, Azerbaijan and Armenia." },
        { icon: "\u{1F4F7}", label: "The Camera Piece", color: "#d98ba5", title: "Visual storytelling", text: "I enjoy photography, videography and video editing." },
        { icon: "\u{1F338}", label: "The Everyday Outfit", color: "#e5d4f5", title: "Me, in general", text: "Creative, communicative, organised and adaptable. I like teamwork and leading, and I enjoy seeing things from different perspectives while keeping my own ideas. I read books, watch films and travel." }
      ]}] },

    boutique: { file: "boutique.html", nav: "Boutique", kind: "grid", title: "The Pink Shopping & Beauty Room", sub: "Every object opens its own little note.",
      sections: [
        { heading: "The Shopping Corner", items: [
          { icon: "\u{1F6CD}\uFE0F", label: "Creative Bag", color: "#f9d3de", title: "Creative ideas", text: "I love creative ideas, visual aesthetics and storytelling, and I enjoy finding new ways to express an idea through photos, videos and design." },
          { icon: "\u{1F6CD}\uFE0F", label: "Experience Bag", color: "#f2b3c4", title: "Social media & content", text: "Contributing to the social media and content of Keghoshvilebi dance ensemble, together with other administrators." },
          { icon: "\u{1F6CD}\uFE0F", label: "Dream Bag", color: "#c95f86", title: "Future goals", text: "I want to keep growing in public relations, digital marketing and content creation, and turn my creative ideas into communication that connects with people." },
          { icon: "\u{1F6CD}\uFE0F", label: "Travel Bag", color: "#d9c3f0", title: "Travel & connections", text: "Nine countries visited, and international friendships made through dance and other experiences." }]},
        { heading: "The Beauty Vanity", items: [
          { icon: "\u{1FA9E}", label: "Mirror", color: "#f4c2d0", title: "How I see myself", text: "I see myself as creative, open-minded and still growing, always learning from people and new experiences." },
          { icon: "\u{1F337}", label: "Perfume", color: "#e5d4f5", title: "The impression I leave", text: "I hope to leave the impression of someone warm, creative and easy to work with." },
          { icon: "\u{1F58C}\uFE0F", label: "Makeup Brush", color: "#e8a5b8", title: "Attention to detail", text: "Small details make the difference, whether it is a video edit, a poster or a caption." },
          { icon: "\u{1F484}", label: "Lip Gloss", color: "#d98ba5", title: "My style", text: "My style is feminine, creative and a little playful, but always put together." }]},
        { heading: "The Heels Closet", items: [
          { icon: "\u{1F460}", label: "Confidence Heels", color: "#f2b3c4", title: "Confidence", text: "Confidence and self-development." },
          { icon: "\u{1F460}", label: "Leadership Heels", color: "#c95f86", title: "Leadership", text: "Choreography and teaching experience." },
          { icon: "\u{1F460}", label: "Communication Heels", color: "#d9c3f0", title: "Communication", text: "Interpersonal and communication skills." },
          { icon: "\u{1F460}", label: "Creative Heels", color: "#f9d3de", title: "Creativity", text: "Developing original ideas." }]},
        { heading: "The Mirror Moment", mirror: true, items: [
          { icon: "\u{1FA9E}", label: "A little reflection of who I am.", color: "#f4c2d0", title: "Hello, it's me", text: "I'm Salome, a Communication and Marketing student who loves PR, content creation and visual storytelling. I value teamwork, creativity and seeing things from different perspectives while keeping my own ideas." }]}
      ] },

    dance: { file: "dance.html", nav: "Dance", kind: "curtain", title: "Behind the Curtains", sub: "About 15 years of Georgian dance.",
      photos: ["assets/images/dance-1.jpg", "assets/images/dance-2.jpg", "assets/images/dance-3.jpg"],
      items: [
        { icon: "\u{1F483}", label: "The Dancer", color: "#c95f86", title: "The Dancer", text: "Approximately 15 years of Georgian dance experience." },
        { icon: "\u{1F393}", label: "The Choreographer", color: "#a8325e", title: "The Choreographer", text: "Around 2 years of choreography and teaching, working with children, amateur dancers and adults 18+." },
        { icon: "\u{1F3AD}", label: "The Stage", color: "#8a2650", title: "The Stage", text: "Numerous concerts and performances." },
        { icon: "\u{1F9F5}", label: "Behind the Scenes", color: "#c95f86", title: "Behind the Scenes", text: "Backstage preparation, costume coordination and makeup preparation: teamwork and organisation." }] },

    travel: { file: "travel.html", nav: "Travel", kind: "suitcase", title: "Passport to My World", sub: "Click the suitcase.",
      intro: "Travelling has helped me discover different cultures, meet new people and stay open to different perspectives.",
      countries: ["Turkey", "Poland", "North Macedonia", "Bulgaria", "Romania", "Greece", "Ukraine", "Azerbaijan", "Armenia"] },

    lens: { file: "lens.html", nav: "Lens", kind: "camera", title: "Through My Lens", sub: "Press the shutter.",
      photos: ["assets/images/photo-1.jpg", "assets/images/photo-2.jpg", "assets/images/photo-3.jpg", "assets/images/photo-4.jpg", "assets/images/photo-5.jpg", "assets/images/photo-6.jpg"],
      items: [
        { icon: "\u{1F4F8}", label: "Photography", color: "#f4b6c9", title: "Photography", text: "I love capturing moments." },
        { icon: "\u{1F3A5}", label: "Videography", color: "#d98ba5", title: "Videography", text: "Filming videos and performances." },
        { icon: "\u2702\uFE0F", label: "Editing", color: "#c9a7e8", title: "Editing", text: "Editing videos in CapCut." },
        { icon: "\u{1F39E}\uFE0F", label: "Visual Storytelling", color: "#e8a5b8", title: "Visual Storytelling", text: "Communicating ideas through images, video and visual content." }] },

    journey: { file: "journey.html", nav: "Journey", kind: "journey", title: "My Journey So Far",
      blocks: [
        { h: "Education", lines: ["Caucasus University \u2014 Caucasus School of Media (CSM)", "Communication \u2014 Public Relations", "2025 \u2013 Present \u00B7 Second-year student"] },
        { h: "Practical experience: Social Media & Content Creation", sub: "Keghoshvilebi Dance Ensemble (with other administrators)",
          lines: ["Video filming", "Video editing", "Content ideas", "Captions and text writing", "Poster and visual design", "Social media content preparation", "Participation in account administration"] },
        { h: "Account-level results (approximate, whole accounts, not personal)", lines: ["Instagram: ~800 followers; one post over 1M views, others hundreds of thousands", "Facebook: ~17,000 followers; many posts over 100K views", "TikTok: ~8,000 followers; multiple videos with hundreds of thousands of views"],
          photos: ["assets/images/social-1.jpg", "assets/images/social-2.jpg", "assets/images/social-3.jpg"] },
        { h: "Skills", chips: ["Communication", "Creativity", "Teamwork", "Leadership", "Organization", "Adaptability", "Content creation", "Visual storytelling", "Social media", "Canva", "CapCut"] },
        { h: "Languages", lines: ["Georgian \u2014 Native", "English \u2014 B2 / Upper-Intermediate"] }] },

    contact: { file: "contact.html", nav: "Contact", kind: "contact", title: "Let's Connect", sub: "Thank you for taking a little tour through my world." }
  }
};
