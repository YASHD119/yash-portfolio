// Everything on the home page that is not a project lives here.
// Empty strings are hidden on the site, so leave a field empty until it is ready.

export const site = {
  name: 'Yash Deshmukh',

  // Your final address, e.g. 'https://yashdeshmukh.is-a.dev'. Used for link previews.
  url: '',

  // Shown in Google results and link previews.
  description:
    'Yash Deshmukh is a full stack engineer in Pune who works with React, Node.js, FastAPI and PostgreSQL.',

  // Wrap a phrase in *stars* to set it in the italic accent style. Two at most.
  headline: 'I’m Yash, a full stack engineer building *trading tools* and *billing software*.',

  intro:
    'Full stack engineering intern at Sanna Innovations. B.Tech in computer science and engineering, 2026.',

  location: 'Pune, India',

  now: [
    {
      label: 'Building',
      text: 'Astraquant AI, a trading platform at Sanna Innovations. I work with FastAPI, React and PostgreSQL on live market data, risk limits and charts.',
    },
  ],

  experience: [
    {
      when: 'Jun 2026 – now',
      title: 'Full stack engineering intern',
      place: 'Sanna Innovations, remote',
    },
    {
      when: '2023 – 2026',
      title: 'B.Tech, computer science and engineering',
      place: 'Maharashtra Institute of Technology, Pune',
    },
  ],

  tools: [
    { label: 'Languages', items: 'Python, JavaScript, Java, C/C++' },
    { label: 'Web', items: 'React, Node.js, Express, FastAPI' },
    { label: 'Data', items: 'PostgreSQL, MySQL, MongoDB' },
    { label: 'Cloud', items: 'AWS, Docker, Git' },
  ],

  about: [
    'I went to school in Sambhajinagar and studied in Pune. In college I was the secretary of the boys hostel, where I handled residents’ complaints and worked with the staff to fix them.',
    'I also led the dance team, through rehearsals, college fests and competitions.',
  ],

  links: {
    email: 'yash.deshmukh@mitwpu.edu.in',
    github: 'https://github.com/YASHD119',
    linkedin: 'https://www.linkedin.com/in/yash-deshmukh-28955029a',
    // Put a PDF without your phone number in public/, then write '/resume.pdf' here.
    resume: '',
  },
}
