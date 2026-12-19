// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-people",
          title: "people",
          description: "members of the lab",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "themes of work in lab",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
      
        title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
      section: "Posts",
      handler: () => {
        
          window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
        
      },
    },{id: "post-displaying-external-posts-on-your-al-folio-blog",
      
        title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
        
      },
    },{id: "news-fast-forward-we-received-an-innovation-fund-award-from-the-national-brain-appeal-to-develop-scalable-motion-capture-systems-in-collaboration-with-neurogears",
          title: ':fast_forward: We received an Innovation Fund Award from the National Brain Appeal to...',
          description: "",
          section: "News",},{id: "news-congratulations-to-kate-on-being-awarded-a-prestigious-nihr-predoctoral-fellowship",
          title: 'Congratulations to Kate on being awarded a prestigious NIHR Predoctoral Fellowship.',
          description: "",
          section: "News",},{id: "news-at-advances-in-motor-learning-ii-mireia-and-issi-presented-decoding-rating-scales-in-movement-disorders-while-iván-summarised-ongoing-work-on-building-scalable-tech-for-human-behavioural-sampling-anna-gave-a-keynote-on-task-specific-dystonia-and-took-part-in-a-panel-discussion-on-how-to-better-integrate-modern-ml-methods-and-technologies-into-human-motor-science-in-health-and-disease",
          title: 'At Advances in Motor Learning II, Mireia and Issi presented Decoding Rating Scales...',
          description: "",
          section: "News",},{id: "news-at-the-neurophysiological-bases-of-human-movement-anna-gave-a-talk-on-phenomenology-in-human-movement-disorders-and-took-part-in-a-panel-discussion-exploring-black-box-versus-mechanistic-modes-of-scientific-discovery",
          title: 'At the Neurophysiological Bases of Human Movement. Anna gave a talk on Phenomenology...',
          description: "",
          section: "News",},{id: "news-award-news-our-collaboration-with-neurogears-on-scalable-behavioural-acquisition-systems-has-been-recognised-with-the-meta-reality-labs-motor-learning-and-ethical-design-award-congratulations-to-iván-and-marta-for-showcasing-the-work-so-well",
          title: '🎉 Award news! Our collaboration with NeuroGEARS on scalable behavioural acquisition systems has...',
          description: "",
          section: "News",},{id: "news-anna-gave-a-talk-the-fragile-art-of-skill-at-the-ucl-centre-for-neurorehabilitation-monthly-seminar",
          title: 'Anna gave a talk The Fragile Art of Skill at the UCL Centre...',
          description: "",
          section: "News",},{id: "news-thank-you-to-marcelo-mendonça-joaquim-alves-da-silva-and-colleagues-for-the-warm-welcome-and-hosting-my-seminar-at-the-champalimaud-centre-for-the-unknown",
          title: 'Thank you to Marcelo Mendonça, Joaquim Alves da Silva and colleagues for the...',
          description: "",
          section: "News",},{id: "news-wonderful-to-see-artist-scientist-collaborations-at-this-year-s-trellis-arbor-showcase-issi-ceramic-sculptor-zoe-wu-and-people-living-with-dystonia-co-created-a-powerful-piece-rooted-in-lived-experience",
          title: 'Wonderful to see artist–scientist collaborations at this year’s Trellis Arbor Showcase. Issi, ceramic...',
          description: "",
          section: "News",},{id: "news-anna-gave-an-update-on-the-lab-s-work-at-the-ucl-queen-square-movement-disorders-centre-symposium",
          title: 'Anna gave an update on the lab’s work at the UCL Queen Square...',
          description: "",
          section: "News",},{id: "news-a-summer-of-symposium-and-conferences-iván-presented-lab-work-at-the-swc-gcnu-symposium-issi-presented-at-the-annual-association-of-british-neurologists-annual-meeting-mireia-kate-and-issi-presented-at-the-european-academy-of-neurology-congress-in-geneva",
          title: 'A summer of symposium and conferences! Iván presented lab work at the SWC/GCNU...',
          description: "",
          section: "News",},{id: "news-welcome-to-mitul-koria-and-rojin-zahaki-as-research-assistants-in-the-lab",
          title: 'Welcome to Mitul Koria and Rojin Zahaki as research assistants in the lab!...',
          description: "",
          section: "News",},{id: "news-seedling-camden-steam-at-gatsby-and-swc-anna-gave-a-neuroscience-talk-to-local-secondary-school-students-taking-part",
          title: ':seedling: Camden STEAM at Gatsby and SWC! Anna gave a neuroscience talk to...',
          description: "",
          section: "News",},{id: "news-another-great-dystonia-europe-physiotherapy-workshop-at-queen-square-led-by-johanna-blom-bringing-together-physiotherapists-from-across-europe-kate-sampson-showcased-technology-to-enhance-physiotherapy-practice-and-anna-gave-a-lecture-on-dystonia",
          title: 'Another great Dystonia Europe Physiotherapy Workshop at Queen Square led by Johanna Blom,...',
          description: "",
          section: "News",},{id: "news-presented-our-work-at-the-research-meeting-of-the-unit-of-functional-neurosurgery-at-queen-square-to-discuss-collaborative-projects",
          title: 'Presented our work at the research meeting of the Unit of Functional Neurosurgery...',
          description: "",
          section: "News",},{id: "news-kate-discussed-neurophysiotherapy-strategies-and-lifestyle-modification-at-the-dmrf-myoclonus-dystonia-workshop-in-amsterdam",
          title: 'Kate discussed neurophysiotherapy strategies and lifestyle modification at the DMRF Myoclonus Dystonia Workshop...',
          description: "",
          section: "News",},{id: "news-at-the-congresso-de-neurologia-in-porto-anna-delivered-a-keynote-on-towards-a-quantitative-science-of-movement-disorders-alongside-keynotes-from-juan-gallego-and-rui-m-costa",
          title: 'At the Congresso de Neurologia in Porto, Anna delivered a keynote on “Towards...',
          description: "",
          section: "News",},{id: "news-an-inspiring-bonsai-developer-conference-hosted-by-the-champalimaud-centre-for-the-unknown-in-lisbon-anna-co-chaired-the-session-machine-learning-and-quantifying-behaviour-and-presented-work-developing-scalable-technologies-for-movement-disorders",
          title: 'An inspiring Bonsai Developer Conference hosted by the Champalimaud Centre for the Unknown...',
          description: "",
          section: "News",},{id: "projects-computing-phenotype-in-movement-disorders",
          title: 'computing phenotype in movement disorders',
          description: "learning invariant features, characterising variability",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-bridging-pixel-precision-and-clinical-intuition",
          title: 'bridging pixel precision and clinical intuition',
          description: "quantification of movement disorders",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-units-of-rehabilitation",
          title: 'units of rehabilitation',
          description: "physiotherapy and dystonia",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-generalised-dystonia",
          title: 'generalised dystonia',
          description: "reverse engineering causal features",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-task-specific-dystonia",
          title: 'task-specific dystonia',
          description: "how motor control science informs management",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
