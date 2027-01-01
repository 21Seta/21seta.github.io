// Public portfolio content.
export const defaultProfile = {
  name: "Giorgi Seturidze",
  role: "QA Engineer",
  intro:
    "I test web apps and APIs by hand and write automated checks with Java, Selenium and REST Assured.",
  about:
    "I like the small questions behind everyday actions. When I remove the last item from a cart, does the total go back to zero? What happens if a product no longer exists?\n\nI explore these cases by hand, document what I find, and turn the checks worth repeating into automated tests.",
  github: "21Seta",
};

export const defaults = {
  ...defaultProfile,
  revision: 0,
  brand: "Seta",
  workNav: "Work",
  aboutNav: "About",
  workTitle: "Selected work",
  expand: "Expand all",
  collapse: "Collapse all",
  aboutTitle: "About me",
  toolkitTitle: "Toolkit",
  githubLabel: "GitHub",
  footer: "",
  motionOn: "Motion on",
  motionOff: "Motion off",
  contact: "Get in touch",
  contactIntro:
    "Have a question about my work or a project in mind? Leave me a message.",
  nameLabel: "Your name",
  nameHint: "Full name",
  emailLabel: "Email address",
  emailHint: "you@example.com",
  messageLabel: "Message",
  messageHint: "What would you like to talk about?",
  submitLabel: "Send message",
  sending: "Sending…",
  privacy: "Your details are saved privately so I can reply by email.",
  sent: "Message sent.",
  thanks: "Thanks for getting in touch. Your message is in my inbox.",
  done: "Done",
  showArt: true,
  showChat: true,
  chatTitle: "Ask Seta",
  chatEmail: "seturidzegeorge3@gmail.com",
  showWork: true,
  showAbout: true,
  showToolkit: true,
  showProfile: true,
  showFooter: true,
  showContact: true,
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/giorgi-seturidze/" },
  ],
  skills: [
    { label: "Browser", value: "Java, Selenium WebDriver" },
    { label: "API", value: "REST Assured" },
    { label: "Test runs", value: "TestNG, Maven, Extent Reports" },
    { label: "Manual QA", value: "Test cases, decision tables, bug reports" },
  ],
};
export type Profile = typeof defaults;
