const config: Config = {
  projects: [
    {
      name: "reseter.css",
      description:
        "The modern CSS reset (1.2k+ GitHub stars)",
      url: "https://github.com/ikrishg/reseter.css",
    },
    {
      name: "Orpheus",
      description: "📝 Poetry Showcase Built With Next.Js and Tailwind",
      url: "https://github.com/ikrishg/orpheus",
    },
    {
      name: "Nom",
      description: "How much do I love your name?",
      url: "https://github.com/ikrishg/nom",
    },
    {
      name: "Dockyard",
      description:
        "🐳 The YSWS Dock. A HackClub YSWS dashboard built with Sveltekit",
      url: "https://github.com/ikrishg/dockyard",
    },
    {
      name: "Panasch",
      description: "Beautiful Opinionated Logging for Node.js ✍️",
      url: "https://github.com/ikrishg/panasch",
    },
    {
      name: "Mnemo",
      description:
        "Save snips of information under various categories to remember them 🧠",
      url: "https://github.com/ikrishg/mnemo",
    },
    {
      name: "Verstappen",
      description: "Download, Optimize and Save Images from the Web 🔥",
      url: "https://github.com/ikrishg/verstappen",
    },
    {
      name: "Tastebuds",
      description:
        "One line AI-generated description of your recent music taste 💄",
      url: "https://github.com/ikrishg/tastebuds",
    },
    {
      name: "HTM Discord Bot",
      description:
        "Economy Management solution for one of India's largest Hackathons",
      url: "https://github.com/ikrishg/bot-dc-htm",
    },
    {
      name: "RepoRater.JS",
      description: "Wrapper over the RepoRater API",
      url: "https://github.com/ikrishg/repo-rater.js",
    },
    {
      name: "RepoRater Action",
      description:
        "GitHub Action to ask for a review of your repositories using RepoRater",
      url: "https://github.com/ikrishg/action-repo-rater",
    },
    {
      name: "BioDrop Self",
      description: "Custom Skins for BioDrop",
      url: "https://github.com/ikrishg/biodrop-self",
    },
    {
      name: "Go Todo API",
      description: "A simple REST API for a Todo app built with Go",
      url: "https://github.com/ikrishg/go-todo-api",
    },
  ],
};

interface Config {
  projects: Array<{
    name: string;
    description: string;
    url: string;
  }>;
}

export default config;
