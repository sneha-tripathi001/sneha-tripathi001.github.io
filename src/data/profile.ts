/**
 * Sneha Tripathi Portfolio - Authentic Factual Data Source
 * Directly extracted and professionally organized from Sneha's resume.
 * Strict privacy: Phone number and residential address omitted.
 */

import { asset } from '../lib/asset';

export const profile = {
  name: 'Sneha Tripathi',
  firstName: 'Sneha',
  lastName: 'Tripathi',
  tagline: 'Artist · Performer · Storyteller',
  role: 'Creative Practitioner & Commerce Scholar',
  location: 'Basti, Uttar Pradesh, India',
  shortLocation: 'Basti, UP, India',
  coordinates: '26.7995° N, 82.7876° E',
  availability: 'Open for creative direction, choreography & collaborations',
  intro:
    'A multifaceted creative journey spanning paint, physical movement, digital storytelling, stage performance and vocal expression — grounded in curiosity, precision and the drive to bring ideas to life.',
  about: [
    'Sneha Tripathi is a Bachelor of Commerce student at Siddharth University (graduating in 2026), whose creative practice extends across painting, stage choreography, short-form digital storytelling, and voice presentation.',
    'Her formative years were defined by active leadership and expressive pursuits: serving as Blue House Captain, competing as a state-level basketball athlete, performing award-winning dance choreography, qualifying national examinations, and mentoring students in classroom environments.',
    'She bridges the analytical rigor of commerce with the fluid intuition of art — approaching every canvas, performance, and digital frame with attention to rhythm, balance, and emotional resonance.',
  ],
  contact: {
    email: 's.tripathisneha@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sneha-tripathi-0a4b042b9/',
    instagram: 'https://www.instagram.com/s.tripathisneha/',
    linkedinLabel: 'sneha-tripathi',
    instagramLabel: '@s.tripathisneha',
  },
  quotes: {
    hero: 'Where analytical precision in commerce meets the expressive soul of fine art, dance, and digital storytelling.',
    commerce: 'Balancing balance sheets with brushstrokes — procedural discipline creates the structure for creative freedom.',
    athletics: 'Built on the court as a state-level basketball player and Blue House Captain: discipline is the backbone of creative composure.',
    mentorship: 'At Omni International School, I learned that communication begins with empathy and observing how each human mind comes alive.',
    craft: 'Art is not a solitary medium — it is how I observe (Painting), how I move (Dance), how I shape space (Craft & Displays), and how I connect (Voice & Storytelling).',
  },
};

export const meaningfulQuotes = [
  {
    quote:
      'Balancing the analytical clarity of commerce with the fluid intuition of art — every ledger demands precision, every canvas demands soul.',
    author: 'Sneha Tripathi',
    theme: 'Analytical Mind & Creative Heart',
  },
  {
    quote:
      'Discipline on the basketball court taught me that leadership is silent synchronization. When you lead Blue House, you carry everyone forward together.',
    author: 'Sneha Tripathi',
    theme: 'Athletic Composure & Team Leadership',
  },
  {
    quote:
      'Choreography is physical geometry; painting is emotional stillness. In both, you learn that beauty lives entirely in the subtleties of timing.',
    author: 'Sneha Tripathi',
    theme: 'Performing Arts & Fine Art',
  },
  {
    quote:
      'Mentoring students at Omni International School revealed that true teaching is discovering how each unique mind catches fire.',
    author: 'Sneha Tripathi',
    theme: 'Pedagogy & Classroom Mentorship',
  },
  {
    quote:
      'From the intimacy of a podcast microphone to the kinetic pacing of a video reel, storytelling is the universal bridge of human connection.',
    author: 'Sneha Tripathi',
    theme: 'Voice & Digital Communication',
  },
];

export const routes = [
  { path: '/', label: 'Home', index: '00', title: 'Sneha Tripathi — Commerce Scholar, Performing Artist & Creator' },
  {
    path: '/about',
    label: 'About',
    index: '01',
    title: 'About — Sneha Tripathi',
    description: 'Sneha Tripathi: Education, creative philosophy, athletic leadership and artistic journey.',
  },
  {
    path: '/projects',
    label: 'Projects',
    index: '02',
    title: 'Interactive Projects — Sneha Tripathi',
    description: 'Explore Sneha Tripathi’s 8 creative activities with an interactive physics playground.',
  },
  {
    path: '/achievements',
    label: 'Achievements',
    index: '03',
    title: 'Achievements & Distinctions — Sneha Tripathi',
    description: 'State-level basketball, Blue House Captaincy, dance award, Sanskrit examination & certificate.',
  },
  {
    path: '/experience',
    label: 'Experience',
    index: '04',
    title: 'Experience & Skills — Sneha Tripathi',
    description: 'Omni International School classroom experience and core creative competencies.',
  },
  {
    path: '/contact',
    label: 'Contact',
    index: '05',
    title: 'Contact — Sneha Tripathi',
    description: 'Direct contact channels, verified profiles, and collaboration inquiries.',
  },
] as const;

export type CreativeActivity = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  impact: string;
  film: string;
  image?: string;
  tags: string[];
  aspect: string;
};

export const authenticWorks = [
  {
    id: 'dance-stage',
    index: '01',
    title: 'Basti Stage Dance Performance',
    subtitle: '2nd Position Award Winner · Classical & Folk Stage Choreography',
    category: 'Performing Arts',
    date: 'Awarded Festival Routine',
    image: asset('/assets/work/dance_stage_gola.jpg'),
    aspect: 'Choreography & Rhythm',
    description:
      'Sneha performing and choreographing on the grand festival stage in Basti (Nagar Palika Parishad), securing 2nd prize for synchronized choreography, dynamic stage presence, and graceful folk rhythm.',
    tags: ['Basti Dance 2nd Position', 'Live Stage', 'Choreography', 'Folk & Classical'],
    accentColor: '#e11d48',
  },
  {
    id: 'painting-sunset',
    index: '02',
    title: 'Heritage Chhatri Dome at Sunset',
    subtitle: 'Original Fine Art Painting · Watercolor & Fine-line Inks',
    category: 'Fine Art & Painting',
    date: 'Studio Sketchbook Series',
    image: asset('/assets/work/painting_dome_sunset.jpg'),
    aspect: 'Architectural Heritage & Color',
    description:
      'A delicate study of Indian architectural heritage — a domed chhatri standing against a warm twilight sky with swallows in flight, rendered with soft watercolor gradients and fine pigment inks.',
    tags: ['Heritage Architecture', 'Watercolor', 'Twilight Sky', 'Fine-line Inks'],
    accentColor: '#f97316',
  },
  {
    id: 'cards-trio',
    index: '03',
    title: 'Royal Court Trio: Jack, Queen & King',
    subtitle: 'Signed Hand-Drawn Inks · July 28, 2023',
    category: 'Illustration & Drawing',
    date: 'Signed 28/07/2023',
    image: asset('/assets/work/drawing_cards_trio.jpg'),
    aspect: 'Heraldic Linework & Marker Art',
    description:
      'Original hand-drawn playing cards featuring the Jack of Spades, Queen of Diamonds, and King of Clubs with meticulous linework, vibrant ink coloring, and artist signature.',
    tags: ['Signed Original Art', 'Ink & Marker', 'Heraldic Design', 'Character Linework'],
    accentColor: '#1a2ffb',
  },
  {
    id: 'owl-bodyart',
    index: '04',
    title: 'Jeweled Mandala Owl Body Art',
    subtitle: 'Ornamental Hand & Wrist Illustration',
    category: 'Ornamental Art & Embellishment',
    date: 'Botanical Series',
    image: asset('/assets/work/art_owl_bodyart.jpg'),
    aspect: 'Ornamental Symmetry & Color Harmony',
    description:
      'A jeweled ornamental owl illustration drawn on the wrist, framed against lush garden greenery. Features rich jewel tones in purple, magenta, and turquoise with intricate mandala feather patterning.',
    tags: ['Mandala Artwork', 'Body Art', 'Color Gradient', 'Symmetry'],
    accentColor: '#9333ea',
  },
];

export const creativeActivities: CreativeActivity[] = [
  {
    id: 'painting',
    index: '01',
    title: 'Painting & Sketching',
    tagline: 'Artistic expression and fine attention to detail',
    description:
      'Original paintings across watercolors, acrylics, and sketching — from Rajasthani heritage domes at sunset to fine-line ink illustrations and botanical studies.',
    impact: 'Develop artistic expression, patience and acute observational precision.',
    film: 'brush',
    image: asset('/assets/work/painting_dome_sunset.jpg'),
    tags: ['Heritage Sunset Dome', 'Acrylics & Inks', 'Pencil Sketching', 'Watercolor'],
    aspect: 'Fine Art & Drawing',
  },
  {
    id: 'dance',
    index: '02',
    title: 'Dance & Choreography',
    tagline: 'Confidence, stage presence & physical storytelling',
    description:
      'Dance is where rhythm translates into physical geometry. Sneha has performed and choreographed on public and collegiate festival stages, winning 2nd position in Basti.',
    impact: 'Instilled confidence, spatial discipline, stage timing, and physical storytelling.',
    film: 'motion',
    image: asset('/assets/work/dance_stage_gola.jpg'),
    tags: ['Basti Dance 2nd Position', 'Stage Performance', 'Classical & Contemporary', 'Rhythm'],
    aspect: 'Performing Arts',
  },
  {
    id: 'drawing',
    index: '03',
    title: 'Royal Cards & Ink Illustration',
    tagline: 'Meticulous heraldic character linework & markers',
    description:
      'Hand-drawn ink and marker illustrations including the signed Royal Court Trio (Jack, Queen & King) on paper, combining historical ornament with crisp modern drafting.',
    impact: 'Mastery of line weight, marker saturation, and character design balance.',
    film: 'craft',
    image: asset('/assets/work/drawing_cards_trio.jpg'),
    tags: ['Signed Original Art', 'Ink & Marker', 'Heraldic Design', 'Character Linework'],
    aspect: 'Ink Illustration',
  },
  {
    id: 'bodyart',
    index: '04',
    title: 'Mandala Body Art & Embellishment',
    tagline: 'Intricate jewel-toned ornamental patterning',
    description:
      'Intricate ornamental illustrations and wrist body art, featuring vibrant jewel-toned mandala owls and botanical flourishes with geometric precision.',
    impact: 'Precision brushwork on organic curves, color harmony, and micro-detailing.',
    film: 'atelier',
    image: asset('/assets/work/art_owl_bodyart.jpg'),
    tags: ['Jeweled Mandala Owl', 'Body Art', 'Color Harmony', 'Micro Detailing'],
    aspect: 'Ornamental Design',
  },
  {
    id: 'content',
    index: '05',
    title: 'Content Creation & Storytelling',
    tagline: 'Enhanced visual communication & digital storytelling',
    description:
      'Creating dynamic short-form video work — Reels, mini-vlogs, and cinematic transition edits. The craft involves pre-visualizing cuts, timing transitions to audio beats, and communicating ideas that captivate viewers in seconds.',
    impact: 'Enhanced visual communication and digital storytelling through modern video formats.',
    film: 'reel',
    tags: ['Reels', 'Mini Vlogs', 'Transition Videos', 'Video Editing'],
    aspect: 'Digital Media',
  },
  {
    id: 'displays',
    index: '06',
    title: 'Poster Making & School Displays',
    tagline: 'Visual hierarchy, typography & exhibition design',
    description:
      'Designing visual displays, thematic bulletin exhibitions, and communication posters for educational environments. Transforming architectural corridors and exhibition walls into engaging visual experiences.',
    impact: 'Contributed directly to school exhibitions and engaging classroom environments.',
    film: 'poster',
    tags: ['Exhibition Design', 'Typography', 'Visual Hierarchy', 'Display Themes'],
    aspect: 'Spatial & Print Design',
  },
  {
    id: 'drama',
    index: '07',
    title: 'Drama & Role Plays',
    tagline: 'Expressive characterization & interactive performance',
    description:
      'Engaging in theatrical performances and role-playing scenarios that bring educational, social, and emotional narratives alive. Demands quick adaptability, vocal projection, and audience connection.',
    impact: 'Developed expressive, empathetic, and interactive storytelling methods.',
    film: 'thread',
    tags: ['Theatrical Performance', 'Role Playing', 'Narrative Embodiment', 'Stage Presence'],
    aspect: 'Theatrical Arts',
  },
  {
    id: 'events',
    index: '07',
    title: 'Event Decoration & Themes',
    tagline: 'Atmospheric planning & spatial composition',
    description:
      'Conceptualizing and assembling full environmental themes for ceremonies, festivals, and cultural events. Balances color palettes, lighting, spatial flow, and handmade decorative elements.',
    impact: 'Strengthened creative planning, team coordination, and environmental design.',
    film: 'atelier',
    tags: ['Event Styling', 'Theme Planning', 'Spatial Coordination', 'Decor Architecture'],
    aspect: 'Event Direction',
  },
  {
    id: 'voice',
    index: '08',
    title: 'Podcast & Voice Presentation',
    tagline: 'Pronunciation clarity, conversational warmth & narration',
    description:
      'Hosting conversations, anchoring live stages, and recording audio pieces with clear diction and inviting presence. Treating the microphone as an intimate space of genuine human connection.',
    impact: 'Refined pronunciation clarity, public speaking composure, and vocal modulation.',
    film: 'voice',
    tags: ['Podcasting', 'Live Anchoring', 'Voice Modulation', 'Public Speaking'],
    aspect: 'Audio & Speech',
  },
];

export const education = [
  {
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Siddharth University Uttar Pradesh',
    year: '2026',
    place: 'Siddharthnagar, India',
    score: '72.8%',
    note: 'Undergraduate degree in progress, focusing on commercial operations and management.',
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Delhi School of Excellence',
    year: '2023',
    place: 'Basti, India',
    score: '68%',
    note: 'Senior Secondary Certificate under the Central Board of Secondary Education.',
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Saraswati Vidya Mandir Rambagh',
    year: '2021',
    place: 'Basti, India',
    score: '70%',
    note: 'Secondary School Examination under the Central Board of Secondary Education.',
  },
];

export const scholasticAwards = [
  {
    index: '01',
    title: 'State-Level Basketball Player',
    detail: 'Competed at the state level; built deep teamwork discipline, physical stamina, and athletic leadership.',
    category: 'Athletics & Leadership',
  },
  {
    index: '02',
    title: 'Blue House Captain',
    detail: 'School leadership role managing student teams, delegating responsibilities, and fostering inter-house motivation.',
    category: 'Student Leadership',
  },
  {
    index: '03',
    title: 'Second Position in Dance',
    detail: 'Secured 2nd position in dance performance in Basti, organized by Nagar Palika Parishad.',
    category: 'Performing Arts',
  },
  {
    index: '04',
    title: 'Bhartiya Sanskrit Gyan Pariksha',
    detail: 'Qualified national examination under the aegis of Gayatri Teerth, Haridwar.',
    category: 'Scholastic Examination',
  },
  {
    index: '05',
    title: 'School Activities & Social Volunteering',
    detail: 'Active contributor to school events, community drives, and social welfare programs.',
    category: 'Community Service',
  },
];

export const experience = {
  institution: 'Omni International School, Basti',
  role: 'Educational & Classroom Mentorship',
  summary:
    'Hands-on pedagogical experience inside an active school environment — engaging directly with students and faculty.',
  outcomes: [
    'Deepened comprehension of child psychology, developmental stages, and diverse learning styles.',
    'Enhanced classroom management techniques, instructional pacing, and dynamic communication skills.',
  ],
};

export const certificate = {
  title: 'Design Thinking for Beginners',
  issuer: 'Simplilearn SkillUp',
  date: '16th May 2025',
  mode: 'Online Professional Credential',
  image: asset('/assets/certificate.webp'),
  summary:
    'Demonstrated initiative in applying human-centered design principles, empathy mapping, ideation, and rapid prototyping.',
};

export const skills = [
  { name: 'Creativity', desc: 'Synthesizing fresh ideas across traditional art, digital media, and spatial design.' },
  { name: 'Public Speaking', desc: 'Composed, articulate stage presence for anchoring, presentations, and debates.' },
  { name: 'Communication', desc: 'Empathetic listening, clear articulation, and adaptable interpersonal dialogue.' },
  { name: 'Adaptability', desc: 'Quickly mastering new mediums, software tools, performance briefs, and environments.' },
  { name: 'Self-Motivation', desc: 'Independently driven to practice, iterate, and see projects through to completion.' },
  { name: 'Project Management', desc: 'Organizing creative materials, choreographic rehearsals, and event timelines.' },
];

export const hobbies = ['Painting', 'Art & Craft', 'Dance Choreography', 'Sports & Basketball', 'Podcasting'];
