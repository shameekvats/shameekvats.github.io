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
  },{id: "nav-projects",
          title: "projects",
          description: "A growing collection of my personal projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed papers, conference contributions and theses on textile recycling, electrospinning and fibre materials.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "Insights on engineering, automation, and experiences from lab to life",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-designing-a-full-size-led-table-lamp-ribbed-shade-wooden-base-practical-glow",
      
        title: "Designing a Full-Size LED Table Lamp: Ribbed Shade, Wooden Base, Practical Glow",
      
      description: "A larger, practical lamp build combining a ribbed cylindrical shade, wooden base, and LED lighting into a refined everyday object",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/led-table-lamp-design-fabrication/";
        
      },
    },{id: "post-designing-a-wireless-charging-iphone-dock-for-standby-mode",
      
        title: "Designing a Wireless Charging iPhone Dock for StandBy Mode",
      
      description: "A functional additive manufacturing project combining CAD, prototyping, and daily-use product design",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/wireless-charging-iphone-dock/";
        
      },
    },{id: "post-designing-mini-lamps-from-cad-concepts-to-functional-prints",
      
        title: "Designing Mini Lamps: From CAD Concepts to Functional Prints",
      
      description: "A compact lighting project combining additive manufacturing, prototyping, and creative functional design",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/mini-lamps-design-fabrication/";
        
      },
    },{id: "post-e-waste-server-build-turning-an-old-hp-mini-into-a-home-file-server",
      
        title: "E-Waste Server Build: Turning an Old HP Mini into a Home File Server...",
      
      description: "A step-by-step guide to turning a 32-bit HP Mini netbook into a low-power, headless file server with Debian 12, SSH, Samba and FileBrowser",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/e-waste-server-build-hp-mini/";
        
      },
    },{id: "post-small-boards-real-builds-a-micro-bit-robot-arm-and-a-raspberry-pi-zero-ad-blocker",
      
        title: "Small Boards, Real Builds: A micro:bit Robot Arm and a Raspberry Pi Zero...",
      
      description: "Two small embedded projects, a micro:bit-controlled robot arm and a network-wide ad blocker with Pi-hole on a Raspberry Pi Zero",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/microbit-robot-arm-and-pi-hole/";
        
      },
    },{id: "post-breathing-new-life-into-a-surface-go-3-with-ubuntu",
      
        title: "Breathing New Life into a Surface Go 3 with Ubuntu",
      
      description: "A comprehensive guide to installing Ubuntu on a Microsoft Surface Go 3 tablet",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/ubuntu-surface-go-3/";
        
      },
    },{id: "post-building-low-key-an-event-platform-with-payment-gateway",
      
        title: "Building Low Key: An Event Platform with Payment Gateway",
      
      description: "Creating a ticket sales platform for electronic music events with integrated payment processing",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/building-lowkey-event-platform/";
        
      },
    },{id: "post-early-steps-in-industrial-robotics-and-automation",
      
        title: "Early Steps in Industrial Robotics and Automation",
      
      description: "Setting up a simulated production line with Python and Dobot Magician",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/industrial-robotics-automation/";
        
      },
    },{id: "projects-design-amp-prototyping",
          title: 'design &amp;amp; prototyping',
          description: "from CAD design to 3D-printed functional prototypes",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3dprint/";
            },},{id: "projects-electrospinning",
          title: 'electrospinning',
          description: "nanofibers from polymer solutions",
          section: "Projects",handler: () => {
              window.location.href = "/projects/electrospinning/";
            },},{id: "projects-home-server",
          title: 'home server',
          description: "building a self-hosted NAS with cloud services on a Raspberry Pi 5",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pi-nas/";
            },},{id: "projects-project-management",
          title: 'project management',
          description: "event organization &amp; management",
          section: "Projects",handler: () => {
              window.location.href = "/projects/project-management/";
            },},{id: "projects-web-development",
          title: 'web development',
          description: "building functional websites with modern frameworks",
          section: "Projects",handler: () => {
              window.location.href = "/projects/web-development/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%68%61%6D%65%65%6B%76%61%74%73@%70%72%6F%74%6F%6E.%6D%65", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/shameekvats", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/shameekvats", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-3724-7974", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xbwnYzYAAAAJ", "_blank");
        },
      },{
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
