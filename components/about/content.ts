// Reference/demo copy. Edit these entries to personalize the journey.
export type StoryPart = { text: string; href?: string };
export type Milestone = { year: number; title: string; description: string; handle: string; time: string; images: {src: string; alt: string}[]; detailImages: {src: string; alt: string}[]; detailTitle: string[]; story: StoryPart[]; anchor: {x: number; y: number; side: "left" | "right"} };

export const aboutContent = {
  label: "Start small grow big",
  heading: ["About Me (&)", "My Journey"],
  introduction: "Seven years ago I started learning skills online for the first time. What happened after that is easier to show than explain.",
  email: "zaryab@devnex.co",
};

export const milestones: Milestone[] = [
  {
    "year": 2019,
    "title": "Starting out with my brother",
    "description": "My brother Khayam showed me his friend earning money online by building online stores. I went to learn from him and bothered him with questions for three months straight.",
    "handle": "@Zaryab",
    "time": "7 years ago",
    "images": [
      {
        "src": "/images/hero-portrait.png",
        "alt": "Zaryab Ahmed"
      },
      {
        "src": "/images/about/6938003e6bd18390b3bef67c.avif",
        "alt": ""
      }
    ],
    "detailImages": [
      {
        "src": "/images/about/6945df05a90861c514ccbed5.svg",
        "alt": ""
      },
      {
        "src": "/images/about/6945df25b4ed7feceb529a70.avif",
        "alt": ""
      }
    ],
    "detailTitle": [
      "Starting out with my brother"
    ],
    "story": [
      {
        "text": "My brother Khayam introduced me to a friend who was earning money online by building e-commerce stores. I had no plan and no career goal, just curiosity. I went to him to learn, and for three months straight I bothered him with question after question. Somewhere in those late nights I realised this was what I wanted to do."
      }
    ],
    "anchor": {
      "x": 1111.09,
      "y": 6.5,
      "side": "right"
    }
  },
  {
    "year": 2020,
    "title": "First Job After Learning",
    "description": "I got the job through a reference as a Shopify developer and worked there for about a year.",
    "handle": "@shopify developer",
    "time": "6 years ago",
    "images": [
      {
        "src": "/images/about/6938003e6bd18390b3bef67c.avif",
        "alt": ""
      },
      {
        "src": "/images/about/69399f930d96c6e20e538418.avif",
        "alt": ""
      }
    ],
    "detailImages": [
      {
        "src": "/images/about/6945df05a90861c514ccbed5.svg",
        "alt": ""
      },
      {
        "src": "/images/about/6945df05926be20e2a5210dc.svg",
        "alt": ""
      }
    ],
    "detailTitle": [
      "First Job After Learning"
    ],
    "story": [
      {
        "text": "A reference landed me my first real job as a Shopify developer. Practicing on my own was comfortable, but building stores for real businesses was different: every product page, theme tweak, and checkout detail mattered. That year taught me how online stores actually make money, and why a beautiful store means nothing if nobody can find it."
      }
    ],
    "anchor": {
      "x": 186.086,
      "y": 341.5,
      "side": "left"
    }
  },
  {
    "year": 2021,
    "title": "WordPress and SEO in parallel",
    "description": "I learned WordPress and SEO side by side, WordPress from my tuition teacher and SEO through iSkills.",
    "handle": "@wordpress & seo",
    "time": "5 years ago",
    "images": [
      {
        "src": "/images/about/69399f936be7964da2364ec5.avif",
        "alt": ""
      }
    ],
    "detailImages": [
      {
        "src": "/images/about/6945df057bcc609a31ad9653.avif",
        "alt": ""
      }
    ],
    "detailTitle": [
      "WordPress and SEO in parallel"
    ],
    "story": [
      {
        "text": "I started learning two skills at once. My tuition teacher had just landed a WordPress job, so I learned WordPress from him. At the same time I studied SEO through iSkills. Building sites and learning how they rank turned out to be the perfect combination: I could finally make websites that people actually found on Google."
      }
    ],
    "anchor": {
      "x": 105.086,
      "y": 739.5,
      "side": "left"
    }
  },
  {
    "year": 2022,
    "title": "Top Rated on Fiverr",
    "description": "Freelancing on Fiverr, offering WordPress services, and growing into a Top Rated Seller.",
    "handle": "@fiverr",
    "time": "4 years ago",
    "images": [
      {
        "src": "/images/about/69399f93c84f50980dd014b3.avif",
        "alt": ""
      },
      {
        "src": "/images/about/69399f9327bbf72053c6447f.avif",
        "alt": ""
      }
    ],
    "detailImages": [
      {
        "src": "/images/about/6945df0596a543d59e90401b.svg",
        "alt": ""
      },
      {
        "src": "/images/about/6945df0508fec342703e430f.svg",
        "alt": ""
      }
    ],
    "detailTitle": [
      "Top Rated on Fiverr"
    ],
    "story": [
      {
        "text": "I took my WordPress skills to Fiverr and started freelancing. Order by order, with clients from around the world, I built a track record of on-time delivery and happy buyers, and earned the Top Rated Seller badge. It taught me how to communicate with clients, manage deadlines, and deliver work people come back for."
      }
    ],
    "anchor": {
      "x": 998.086,
      "y": 1092.5,
      "side": "right"
    }
  },
  {
    "year": 2023,
    "title": "My first SEO job",
    "description": "Joined my friend's company Devnex as an intermediate-level SEO Analyst.",
    "handle": "@devnex",
    "time": "3 years ago",
    "images": [
      {
        "src": "/images/about/69399f9348881bb03b006451.avif",
        "alt": ""
      },
      {
        "src": "/images/about/69399f933cc29e0ef38aa1b4.avif",
        "alt": ""
      }
    ],
    "detailImages": [
      {
        "src": "/images/about/6945df05fc58dfb3e9f5fbec.svg",
        "alt": ""
      },
      {
        "src": "/images/about/6945df06fafef34d89b8c2f0.svg",
        "alt": ""
      }
    ],
    "detailTitle": [
      "My first SEO job"
    ],
    "story": [
      {
        "text": "SEO became my full-time focus when I joined my friend at his company, Devnex, as an intermediate-level SEO Analyst. Keyword research, technical audits, on-page optimisation, and reporting became my daily work. Working on real client campaigns showed me how rankings turn into traffic, leads, and revenue."
      }
    ],
    "anchor": {
      "x": 582.086,
      "y": 1482.5,
      "side": "left"
    }
  },
  {
    "year": 2024,
    "title": "SEO freelancing on Upwork",
    "description": "Took my SEO expertise to Upwork and worked with clients on rankings and organic growth.",
    "handle": "@upwork",
    "time": "2 years ago",
    "images": [
      {
        "src": "/images/about/69399f93c84f50980dd014b3.avif",
        "alt": ""
      },
      {
        "src": "/images/about/69399f933cc29e0ef38aa1b4.avif",
        "alt": ""
      }
    ],
    "detailImages": [
      {
        "src": "/images/about/6945df0596a543d59e90401b.svg",
        "alt": ""
      },
      {
        "src": "/images/about/6945df06fafef34d89b8c2f0.svg",
        "alt": ""
      }
    ],
    "detailTitle": [
      "SEO freelancing on Upwork"
    ],
    "story": [
      {
        "text": "With hands-on agency experience behind me, I started freelancing on Upwork as an SEO specialist. I helped clients with keyword strategy, technical SEO, content optimisation, and link building, always focused on results they could measure: higher rankings, more organic traffic, and better ROI."
      }
    ],
    "anchor": {
      "x": 59.0859,
      "y": 1766.5,
      "side": "left"
    }
  },
  {
    "year": 2025,
    "title": "The journey continues",
    "description": "Working on multiple projects of my own, running 20+ websites, and growing on LinkedIn.",
    "handle": "@Zaryab",
    "time": "1 year ago",
    "images": [
      {
        "src": "/images/hero-portrait.png",
        "alt": "Zaryab Ahmed"
      }
    ],
    "detailImages": [
      {
        "src": "/images/hero-portrait.png",
        "alt": "Zaryab Ahmed"
      }
    ],
    "detailTitle": [
      "The journey continues"
    ],
    "story": [
      {
        "text": "Today I work on multiple projects of my own and own more than 20 websites, each one a live testing ground for SEO strategies before I use them for clients. I'm also growing my presence on LinkedIn to share what I've learned. Same curiosity as day one, bigger goals. The best work is still ahead."
      }
    ],
    "anchor": {
      "x": 458.086,
      "y": 2129.5,
      "side": "left"
    }
  }
];
