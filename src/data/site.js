// ALL THE WEBSITE'S WORDS LIVE HERE. Edit this file to change the site.
// Everything below is SAMPLE content: replace it with the school's real details.

export const school = {
  name: 'Brainstar Schools',
  town: 'Isiolo',
  showSampleNotice: true, // set to false once the real details are in
  tagline: 'A bright start for every child in Isiolo',
  intro:
    'We teach children from their first day of playgroup to the end of junior school, in small classes with teachers who know them by name.',
  phone: '0700 000 000',
  email: 'info@example.com',
  address: 'Isiolo Town, Isiolo County, Kenya',
  hours: 'Monday to Friday, 8:00 am to 4:30 pm',
}

// PHOTOS: put the files in the public/images folder, then write their names here.
// Example: hero: './images/school-gate.jpg'
// Leave a slot empty ('') to keep the drawing or star.
export const images = {
  logo: '',
  hero: '',
  heroAlt: 'Brainstar Schools, Isiolo', // describes the hero photo for blind visitors
  // Shown on the School life page. Add one line per photo:
  // { src: './images/sports-day.jpg', caption: 'Sports day' },
  gallery: [],
}

export const levels = [
  { name: 'Pre-primary', ages: 'Ages 3 to 5', classes: 'Playgroup, PP1 and PP2', text: 'Songs, stories, play and first letters. Children learn to share, listen and ask questions.', subjects: ['Language activities', 'Number work', 'Creative play', 'Environment'] },
  { name: 'Lower primary', ages: 'Ages 6 to 8', classes: 'Grades 1 to 3', text: 'Reading fluently and counting confidently come first, with plenty of hands-on work.', subjects: ['English', 'Kiswahili', 'Mathematics', 'Religious education', 'Creative activities'] },
  { name: 'Upper primary', ages: 'Ages 9 to 11', classes: 'Grades 4 to 6', text: 'Learners take on projects, science experiments and independent study.', subjects: ['English', 'Kiswahili', 'Mathematics', 'Science and technology', 'Social studies', 'Agriculture'] },
  { name: 'Junior school', ages: 'Ages 12 to 14', classes: 'Grades 7 to 9', text: 'Specialist teachers, practical lessons and guidance on choosing a senior school pathway.', subjects: ['Integrated science', 'Mathematics', 'Languages', 'Pre-technical studies', 'Social studies'] },
]

export const values = [
  { name: 'Curiosity', text: 'Questions are welcome in every lesson.' },
  { name: 'Respect', text: 'We value each family, faith and language in our community.' },
  { name: 'Effort', text: 'We praise hard work and steady progress as well as marks.' },
  { name: 'Care', text: 'Every child has an adult at school they can turn to.' },
]

export const about = {
  story:
    'Tell the story of the school here: who started it, when, and why. Two or three sentences about the first classrooms and how the school has grown will help parents feel they know you.',
  mission: 'To give every learner a strong foundation in knowledge, character and confidence.',
  vision: 'A community where every child in Isiolo can discover what they are good at.',
}

export const staff = [
  { role: 'Head teacher', text: 'Leads teaching and the daily life of the school.' },
  { role: 'Deputy head teacher', text: 'Looks after timetables, discipline and learner welfare.' },
  { role: 'Head of pre-primary', text: 'Helps the youngest children settle in.' },
  { role: 'Admissions officer', text: 'Answers questions about places, fees and visits.' },
]

export const activities = [
  { name: 'Football and athletics', when: 'Tuesday and Thursday', icon: 'ball' },
  { name: 'Music and drama', when: 'Wednesday', icon: 'music' },
  { name: 'Science and coding club', when: 'Friday', icon: 'flask' },
  { name: 'Environment club', when: 'Friday', icon: 'tree' },
  { name: 'Reading club', when: 'Monday', icon: 'book' },
  { name: 'Debate and chess', when: 'Wednesday', icon: 'chess' },
]

export const day = [
  ['7:30 am', 'Arrival and assembly'],
  ['8:00 am', 'Morning lessons'],
  ['10:30 am', 'Break and snack'],
  ['11:00 am', 'Lessons'],
  ['1:00 pm', 'Lunch and rest'],
  ['2:00 pm', 'Practical lessons'],
  ['3:30 pm', 'Clubs and games'],
  ['4:30 pm', 'Home time'],
]

export const steps = [
  { name: 'Visit us', text: 'Come and see the classrooms and meet the teachers.' },
  { name: 'Apply', text: 'Send the enquiry form or collect one from the school office.' },
  { name: 'Meet the teacher', text: 'Your child spends a relaxed session with us so we can place them well.' },
  { name: 'Join', text: 'Receive your letter, confirm the place and pick up the uniform list.' },
]

export const documents = [
  'Copy of the birth certificate',
  'Most recent school report, if your child is transferring',
  'Two passport photos of the child',
  'Copy of a parent or guardian’s ID',
  'Immunisation record, for pre-primary',
]

export const faqs = [
  { q: 'What are the school fees?', a: 'Put the fee structure here, or invite parents to ask the office for the current one.' },
  { q: 'Is there school transport?', a: 'List the routes and pick-up points here, if the school runs a bus.' },
  { q: 'Can my child join in the middle of the year?', a: 'Explain here whether transfers are accepted and which terms have space.' },
]

export const news = [
  { slug: 'open-day', type: 'Event', date: '23 January 2027', title: 'Open day for new families', text: 'Tour the classrooms, meet the teachers and ask about places for the coming year.' },
  { slug: 'science-fair', type: 'Event', date: '19 February 2027', title: 'Learners’ science fair', text: 'Projects on water, solar power and farming in dry lands, presented by the learners.' },
  { slug: 'tree-planting', type: 'News', date: '4 December 2026', title: 'Environment club plants trees', text: 'The club has started a nursery of drought-hardy seedlings beside the playing field.' },
  { slug: 'reading-week', type: 'News', date: '20 November 2026', title: 'A week of stories', text: 'Parents and grandparents came in to read and tell stories in many languages.' },
]
