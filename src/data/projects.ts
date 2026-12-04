export type Device = 'phone' | 'laptop';

export interface Project {
  id: string;
  num: string;
  name: string;
  short: string;
  eyebrow: string;
  tag: string;
  subtitle: string;
  desc: string;
  role: string;
  timeline: string;
  platform: string;
  device: Device;
  /** object-fit for phone screens: originals with white margins use contain */
  fit?: 'cover' | 'contain';
  gallery: string[];
  problem: string;
  approach: string[];
  outcome: string;
  learning: string;
  color: string;
}

const a = (f: string) => `/assets/${f}`;

export const projects: Project[] = [
  {
    id: 'deepfake', num: '01', name: 'Deepfake Detection', short: 'Deepfake',
    eyebrow: 'Deep learning · Computer vision', tag: 'Spotting what was faked',
    subtitle: 'A hybrid CNN + LSTM model that detects manipulated videos and images.',
    desc: 'Combining spatial and temporal deep learning to catch facial manipulation.',
    role: 'ML Developer', timeline: 'Academic project', platform: 'Python · TensorFlow · Keras',
    device: 'laptop',
    gallery: ['deepfake-01-architecture.svg', 'deepfake-02-training.svg'].map(a),
    problem: 'Deepfakes can be convincing frame by frame, and many manipulations only show up as small inconsistencies across time. A detector that looks at single images alone misses part of the picture.',
    approach: [
      'Developed a hybrid deep learning model combining CNN and LSTM architectures to detect manipulated videos and images.',
      'Used the CNN to extract spatial features from each frame and the LSTM to model temporal patterns across frames.',
      'Built and trained the model in TensorFlow and Keras.',
      'Focused on improving detection accuracy and identifying facial manipulation patterns.',
    ],
    outcome: 'A working hybrid CNN–LSTM pipeline, from frame extraction and face cropping to a real / fake prediction, built and trained in TensorFlow and Keras.',
    learning: 'Some signals only appear over time — the model has to look at sequences, not just single frames.',
    color: '#E6E4F7',
  },
  {
    id: 'image-localization', num: '02', name: 'Image Localization', short: 'Localization',
    eyebrow: 'Machine learning · Image processing', tag: 'Where was this photo taken?',
    subtitle: 'Identifying real-world locations from uploaded images, shown on Google Maps.',
    desc: 'Image processing and machine learning that turn a photo into a place on the map.',
    role: 'Developer', timeline: 'Academic project', platform: 'Python · Google Maps',
    device: 'laptop',
    gallery: ['geo-01-pipeline.svg', 'geo-02-interface.svg'].map(a),
    problem: 'A photo often carries enough visual clues to work out where it was taken, but finding that place by hand is slow. The goal was a system that suggests the location automatically and shows it on a map.',
    approach: [
      'Designed an image localization system that identifies real-world locations from uploaded images.',
      'Applied image processing and machine learning techniques integrated with Google Maps.',
      'Improved geographical recognition through feature extraction and image matching.',
      'Created user-friendly layouts to enhance the overall user experience.',
    ],
    outcome: 'An end-to-end flow: upload an image, extract and match its features, and view the estimated location on Google Maps.',
    learning: 'A good ML result still needs a clear interface before people can trust and use it.',
    color: '#DCEFE0',
  },
  {
    id: 'web-apps', num: '03', name: 'Web Apps', short: 'Web apps',
    eyebrow: 'Full-stack · Web development', tag: 'Real briefs, real sites',
    subtitle: 'Counseling & Healing Services, a Custom Bakery concept and a Food web app.',
    desc: 'Three web apps built around different businesses and their customers.',
    role: 'Full-stack Developer', timeline: 'Projects', platform: 'Web · React.js · Node.js',
    device: 'laptop',
    gallery: ['webapps-01-overview.svg'].map(a),
    problem: 'Small businesses need sites that explain what they offer and make it easy for customers to take the next step — book a session, order a cake or place a food order.',
    approach: [
      'Counseling & Healing Services web app: service pages and a simple way for visitors to get in touch.',
      'Custom Bakery concept web app: a product showcase centred on custom orders.',
      'Food web app: menu browsing and an ordering flow.',
      'Built responsive interfaces and deployed them on platforms such as Netlify, Vercel, Render and Hostinger.',
    ],
    outcome: 'Three responsive web apps covering services, product showcase and ordering use cases.',
    learning: 'Each business is different, but the job is the same: make the next step obvious.',
    color: '#FBE3D6',
  },
  {
    id: 'rl-game', num: '04', name: 'RL Game', short: 'RL game',
    eyebrow: 'Reinforcement learning', tag: 'Learning by playing',
    subtitle: 'A game where an agent learns its strategy through reinforcement learning.',
    desc: 'An agent that improves through trial, error and reward.',
    role: 'Developer', timeline: 'Project', platform: 'Python',
    device: 'laptop',
    gallery: ['rl-01-loop.svg'].map(a),
    problem: 'Instead of hand-coding how to play, can an agent learn a good strategy just from the rewards the game gives it?',
    approach: [
      'Set up a game environment that exposes state, actions and rewards.',
      'Trained an agent through the observe → act → reward → update loop.',
      'Balanced exploration of new moves against exploiting moves that already work.',
    ],
    outcome: 'A reinforcement learning game in which the agent learns its play from rewards rather than hard-coded rules.',
    learning: 'Reward design shapes behaviour — the agent learns exactly what you reward, not what you meant.',
    color: '#EEF3C9',
  },
];

export const NAME = 'Sreeram Rajesh';
export const EMAIL = 'sreeramrajeshr638@gmail.com';
export const MAIL = `mailto:${EMAIL}`;
export const LINKEDIN = 'https://www.linkedin.com/in/sriram-rajesh-9b20922b2';
export const GITHUB = 'https://github.com/SreeramRajesh638';
