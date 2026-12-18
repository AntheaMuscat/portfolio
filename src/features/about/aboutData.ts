// The About page content lives here, separate from the layout, so it is easy to update

export const facts = [
  { label: 'Based in', value: 'Malta', key: 'location' },
  { label: 'Studying', value: 'BSc (Hons) Creative Computing, MCAST (Year 3)', key: 'education' },
  { label: 'Focus', value: 'Front-end development and interface design', key: 'focus' },
  { label: 'Open to', value: 'Internships and junior front-end roles', key: 'openTo' },
]

// Kept short on purpose: the strongest skills from each area of study
export const skillGroups = [
  {
    title: 'Front-end',
    key: 'frontEnd',
    skills: ['HTML and CSS', 'JavaScript', 'TypeScript', 'React', 'Redux Toolkit', 'Material UI'],
  },
  {
    title: 'Back-end and mobile',
    key: 'backEnd',
    skills: ['Python', 'FastAPI', 'Firebase', 'SQL', 'Ionic React', 'Flutter'],
  },
  {
    title: 'Testing and quality',
    key: 'quality',
    skills: ['Vitest', 'Playwright', 'Storybook', 'Accessibility (WCAG 2.2)'],
  },
  {
    title: 'Design',
    key: 'design',
    skills: ['Figma', 'User research', 'Wireframing and prototyping', 'Graphic design'],
  },
  {
    title: '3D, XR and hardware',
    key: 'immersive',
    skills: ['C#', 'Blender', 'XR development', 'Computer vision', 'Robotics'],
  },
]

export const education = [
  {
    key: 'bsc',
    when: '2024 – 2027',
    title: 'BSc (Hons) Creative Computing',
    where: 'MCAST Institute of ICT · MQF Level 6',
    status: 'In progress: Year 3, Semester 1',
    groups: [
      {
        label: 'This semester',
        modules: [
          'Advanced Front-End Development',
          'Full Stack Development',
          'XR Development',
          'Image Processing and Computer Vision',
        ],
      },
      {
        label: 'Years 1 and 2',
        modules: [
          'UX Design 1 and 2',
          'Client-Side Scripting 1 and 2',
          'Advanced Web Design',
          'Mobile Applications Development',
          'Cross-Platform Development',
          'Software Test Automation',
          '3D Graphics',
          'Object-Oriented Programming',
          'Data Structures and Algorithms',
          'Software Engineering',
          'Database Essentials',
          'IoT and Physical Computing',
          'Work-Based Learning 1 and 2',
        ],
      },
    ],
  },
  {
    key: 'diploma',
    when: '2022 – 2024',
    title: 'Advanced Diploma in IT (Multimedia Software Development)',
    where: 'MCAST Institute of ICT · MQF Level 4',
    status: 'Completed',
    groups: [
      {
        label: 'Key modules',
        modules: [
          'Website Design',
          'Client-Side Scripting',
          'Introduction to Object-Oriented Programming',
          'Programming for Computer Games',
          'Introduction to Mobile Applications Development',
          'Graphic Design',
          'Motion Graphics',
          'Introduction to Multimedia Design',
          'Relational Databases',
          'Embedded Systems',
        ],
      },
    ],
  },
]

export type GalleryItem = {
  kind: 'image' | 'video'
  src: string
  poster?: string
  width: number
  height: number
  alt: string
  caption: string
}

export const competition = {
  // Photos and clips in public/images/first-global/ and public/videos/first-global/
  // width and height are the real file sizes, so the browser reserves space before loading (no layout shift)
  gallery: [
    { kind: 'image', src: '/images/first-global/team-singapore-2023.webp', width: 903, height: 1200, alt: 'Team Malta in red team shirts standing with their robot in front of the FIRST Global backdrop', caption: 'Team Malta, Singapore 2023' },
    { kind: 'image', src: '/images/first-global/robot-field-singapore-2023.webp', width: 1092, height: 1200, alt: 'Team Malta robot on the purple competition field, with a sponsor board on its tall lift arm', caption: 'Our robot on the field, Singapore 2023' },
    { kind: 'image', src: '/images/first-global/shirt-design-2023.webp', width: 925, height: 1000, alt: 'Back of the black 2023 team shirt: the name Anthea in large white stacked lettering above sponsor logos for PwC, GO, MITA, Tech.mt and the HSBC Malta Foundation', caption: 'Team shirt I designed, Singapore 2023' },
    { kind: 'video', src: '/videos/first-global/match-singapore-2023.mp4', poster: '/images/first-global/match-singapore-2023-poster.webp', width: 1280, height: 720, alt: 'Video, no sound: Team Malta watching a match from beside the purple competition field', caption: 'Match day, Singapore 2023' },
    { kind: 'image', src: '/images/first-global/result-singapore-2023.webp', width: 900, height: 1200, alt: 'Results screen for a round robin match showing the red alliance, including Malta, winning 107 to 87', caption: 'A round robin win, Singapore 2023' },
    { kind: 'image', src: '/images/first-global/robot-luzzu.webp', width: 900, height: 1200, alt: 'The robot in the pit with a front panel painted like a Maltese luzzu and a Malta sign on top', caption: 'Luzzu-painted front panel' },
    { kind: 'image', src: '/images/first-global/unpacking-athens-2024.webp', width: 1200, height: 900, alt: 'Team members in black team shirts unpacking the robot at the venue', caption: 'Unpacking the robot, Athens 2024' },
    { kind: 'video', src: '/videos/first-global/robot-test-athens-2024.mp4', poster: '/images/first-global/robot-test-athens-2024-poster.webp', width: 1280, height: 720, alt: 'Video, no sound: the robot driving across the practice area carrying two large balls', caption: 'Practice run, Athens 2024' },
    { kind: 'image', src: '/images/first-global/shirt-design-2024.webp', width: 925, height: 1000, alt: 'Back of the black 2024 team shirt: Anthea and Malta in red graffiti lettering over paint splatters, above the same sponsor logos', caption: 'Team shirt I designed, Athens 2024' },
    { kind: 'image', src: '/images/first-global/team-athens-2024.webp', width: 1200, height: 900, alt: 'Team Malta in blue FIRST Global shirts in front of a world map backdrop', caption: 'Team Malta, Athens 2024' },
    { kind: 'image', src: '/images/first-global/arena-athens-2024.webp', width: 1200, height: 900, alt: 'The FIRST Global arena in Athens seen from the stands, with competition fields, big screens and team pits', caption: 'The arena, Athens 2024' },
    { kind: 'video', src: '/videos/first-global/match-athens-2024.mp4', poster: '/images/first-global/match-athens-2024-poster.webp', width: 1280, height: 720, alt: 'Video, no sound: robots competing on the field during a match in the Athens arena', caption: 'Practice Match in the arena, Athens 2024' },
  ] as GalleryItem[],
  stats: [
    { value: '4th', label: 'of 191 national teams, 2023' },
    { value: '2', label: 'international seasons' },
    { value: 'Lead', label: 'programmer both years' },
  ],
  seasons: [
    {
      year: '2023',
      place: 'Singapore',
      text: 'As Lead Programmer, I wrote and tuned the robot’s control code with the team. Team Malta finished 4th out of 191 national teams. I also designed the team’s apparel.',
    },
    {
      year: '2024',
      place: 'Greece',
      text: 'I returned as Lead Programmer for a second season, building on what we learned in Singapore.',
    },
  ],
  learned: [
    'Writing reliable code under real time pressure',
    'Working in a mixed team of programmers, builders and designers',
    'Testing on hardware, where a bug is something you can see',
  ],
}

export const process = [
  { title: 'Sketch first', text: 'Ideas start on paper, so problems show up before any code is written.' },
  { title: 'Build small', text: 'I get the smallest working version running, then add to it step by step.' },
  { title: 'Test early', text: 'Tests and accessibility checks go in while the feature is fresh, not at the end.' },
  { title: 'Refine and ship', text: 'I show the work, listen to feedback, adjust, and deliver.' },
]

export const interests = [
  { title: 'Drawing', text: 'Sketching is where most of my interface and character ideas begin.' },
  { title: 'Baking', text: 'Precise, creative and satisfying, like a well-built component.' },
  { title: 'Robotics', text: 'Two FIRST Global seasons, and still interested in hardware.' },
  { title: 'Music', text: 'Rock and pop punk, usually playing while I work.' },
]
