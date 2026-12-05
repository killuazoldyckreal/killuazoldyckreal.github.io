export const profile = {
  name: "Killua",
  title: "Student developer · creative technologist",
  tagline: "I'm not lazy, I'm just buffering.",
  bio: "I'm a student developer fascinated by the inner workings of computers and the possibilities code can bring to life. I started exploring programming during high school and keep learning by building, experimenting and following curiosity.",
  skills: [
    { name: "Python", group: "Languages", level: "Building with it" },
    { name: "JavaScript", group: "Languages", level: "Exploring the web" },
    { name: "HTML & CSS", group: "Web", level: "Building interfaces" },
    { name: "Java", group: "Learning", level: "Currently learning" },
    { name: "Databases", group: "Foundations", level: "Working knowledge" },
    { name: "Git", group: "Tools", level: "Version control" }
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/killuazoldyckreal", handle: "@killuazoldyckreal" },
    { label: "Discord", url: "https://discord.com/invite/btFBfhzD4N", handle: "Join my server" },
    { label: "Twitter / X", url: "https://twitter.com/coderkillua", handle: "@coderkillua" },
    { label: "Instagram", url: "https://www.instagram.com/coderkillua/", handle: "@coderkillua" },
    { label: "Email", url: "mailto:killuazodyckreal1987@gmail.com", handle: "Say hello" }
  ]
};

export const projects = [
  { id: "kaya", number: "01", name: "Kaya", kind: "Discord music bot", description: "A music bot built to elevate the Discord server experience, with a focus on bringing people together through music.", stack: ["Python"], github: "https://github.com/killuazoldyckreal/Kaya", live: null, color: "#9c7bff" },
  { id: "telecord", number: "02", name: "Telecord", kind: "Cross-platform messaging", description: "A bridge for exchanging messages between Telegram and Discord. Two communities, one conversation.", stack: ["Python"], github: "https://github.com/killuazoldyckreal/Telecord", live: null, color: "#5de1e6" },
  { id: "password-craft", number: "03", name: "Password Craft", kind: "Password generator", description: "Generate customized passwords with clear strength indicators and a simple, focused interface.", stack: ["HTML", "CSS", "JavaScript"], github: "https://github.com/killuazoldyckreal/Password-Generator", live: "https://passwordcraft.netlify.app/", color: "#ff8fcb" },
  { id: "portfolio", number: "04", name: "This portfolio", kind: "Personal playground", description: "A personal space to experiment with interaction, creative coding and the things I'm learning along the way.", stack: ["Three.js", "JavaScript", "CSS"], github: "https://github.com/killuazoldyckreal/killuazoldyckreal.github.io", live: "https://killuazoldyck.is-a.dev/", color: "#72b8ff" }
];
