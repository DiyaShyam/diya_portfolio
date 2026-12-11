export const images: Record<string, string> = { portrait: '/diya.png', school: '/about/school.jpg', college: '/about/college.jpg', water: '/projects/water.jpg',
  sensor: '/projects/sensor.jpg',
  flight: '/projects/flights.jpg',
  records: '/projects/records.jpg',
  teded: '/activities/teded.jpg',
  hosting: '/activities/hosting.jpg',
  brs: '/activities/brs.jpg',
  prefect: '/activities/prefect.jpg',
  hackathons: '/activities/hackathon.jpg' }
export const links: Record<string, string> = {'water:Project report': '/reports/water-report.pdf',
  'water:Source code': 'https://github.com/cyberwars0211-beep/mdp_wateranalysis', 'sensor:Project report': '/reports/posture_report.pdf', 'flight:Research paper': '/reports/flight_report.pdf','records:Project report': '/reports/records_report.pdf'}
export const dates: Record<string, string> = {}
export const socialLinks = {
  email: 'mailto:diyaabdulshyam@gmail.com',
  linkedin: 'https://www.linkedin.com/in/diya-abdul-shyam-8b71aa3b6/',
  github: 'https://github.com/DiyaShyam',
  instagram: 'https://www.instagram.com/diyaaa_shyam/',
}

export const skills = [
  ['Programming & computer science', 'Python · C and C++ · Object-Oriented Programming · Data Structures and Algorithms'],
  ['Web development', 'HTML · CSS · JavaScript · Flask · FastAPI · REST APIs · Bootstrap 5 · Responsive web design · Business website development · E-commerce website development'],
  ['Data science & machine learning', 'XGBoost · Random Forest · Gradient Boosting · SHAP · SMOTE · Data preprocessing · Model evaluation'],
  ['Databases & development tools', 'PostgreSQL · Database Management Systems · Git · GitHub · VS Code'],
  ['Embedded systems & IoT', 'ESP32 · Force-Sensing Resistor (FSR) sensors · IoT · Embedded systems'],
  ['Interpersonal skills', 'Leadership · Communication · Teamwork · Creativity · Public speaking · Problem-solving · Adaptability · Discipline · Willingness to learn'],
]

export const projects = [
  {
    title: 'AquaBio-AI: Dual-Engine Water Risk Assessment', year: '2025', tone: 'water',
    tags: 'Python · Flask · XGBoost · Random Forest · Gradient Boosting · SHAP · SMOTE · Bootstrap 5',
    description: 'A dual-engine water potability prediction platform combining biotechnology-based WHO 2022 rules with machine learning to assess water quality and provide interpretable risk predictions.',
    details: ['Built a WHO 2022 rule engine alongside an ML ensemble trained on 3,276 real-world water-quality samples.', 'Engineered 21 features from 9 raw physicochemical parameters.', 'Evaluated XGBoost, Random Forest, and Gradient Boosting models, achieving 63.8% accuracy and a ROC-AUC of 0.648.', 'Integrated SHAP to make predictions interpretable.', 'Developed a full-stack Flask application with authentication and interactive analytics dashboards.', 'Collaborated with a multidisciplinary biotechnology, engineering, and computing team.'],
    links: ['Project report', 'Source code'],
  },
  {
    title: 'Smart AI-Integrated Pressure Ulcer Monitoring', tone: 'sensor',
    tags: 'IoT · Embedded Systems · Machine Learning · FSR sensors',
    description: 'An IoT embedded systems project focused on building a smart, AI-integrated pressure ulcer monitoring system using force-sensing resistor (FSR) pressure data and machine learning.',
    links: ['Project report'],
  },
  {
    title: 'The Butterfly Effect in Aviation: Cascading Flight Delay Propagation', tone: 'flight',
    tags: 'Probability · Statistics · Research Paper',
    description: 'A Probability and Statistics research paper studying how flight delays cascade and propagate across connected flights using a probabilistic framework.',
    links: ['Research paper'],
  },
  {
    title: 'Cybersecurity Incident Management Platform', tone: 'records',
    tags: 'DBMS · PostgreSQL · FastAPI · REST API',
    description: 'A centralised cybersecurity incident management platform designed to manage security-related records through a relational database and REST API.',
    details: ['Designed a relational database connecting people, assets, vulnerabilities, incidents, investigations, evidence, tickets, and remediation actions through keys and constraints.', 'Developed REST API functionality to create, read, update, and delete records.', 'Implemented analytical summary retrieval for database insights.', 'Collaborated across three team modules sharing one PostgreSQL database and one FastAPI backend.'],
    links: ['Project report'],
  },
]

// key = image name (put the photo in public/activities/); about = text shown in the dropdown
export const activities = [
  { key: 'gravitas', title: 'Gravitas’26 Publicity and Marketing Committee', detail: 'VIT', about: 'Proud to have been part of the Gravitas VIT Marketing and Publicity Committee, helping build excitement around one of VIT’s biggest techno-management festivals by promoting events and creating buzz among students.' },
  { key: 'teded', title: 'TED-Ed Club', detail: 'Public speaking and communication', about: 'As a member of my school TED-Ed Club, I actively participated in public speaking activities, elocution and collaborative discussions. I also took part in Call Connects, interacting with a team from Russia, which helped me build confidence, communication skills and a broader perspective.' },
  { key: 'hosting', title: 'Event Hosting and Elocution', detail: '', about: 'Actively participated in hosting school events and elocution competitions, developing confidence in public speaking, stage presence and effective communication.' },
  { key: 'brs', title: 'BRS Spectrum Charity Fundraiser', detail: 'Volunteering at Bright Riders School, Abu Dhabi', about: "Volunteered at BRS Spectrum, one of Abu Dhabi's biggest school fundraisers, contributing to event activities and supporting its charitable initiatives. The experience strengthened my teamwork, coordination and community engagement skills." },
  { key: 'prefect', title: 'Student Council House Prefect', detail: '', about: 'Served as a House Prefect, taking responsibility for coordinating house activities, encouraging student participation and supporting teamwork and discipline among fellow students. This role helped me develop leadership, responsibility and organisational skills.' },
  { key: 'hackathons', title: 'Hackbattle and 24 hour Hackathons', detail: '', about: 'Participated in hackathons, collaborating with peers to brainstorm ideas, solve real-world problems and develop innovative solutions. These experiences strengthened my problem-solving, teamwork and technical skills.' },
  { key: 'riviera', title: 'Riviera ’27 Publicity and Marketing Committee', detail: 'VIT', about: 'As a member of the Publicity and Marketing Committee for Riviera, VIT’s annual international sports and cultural festival, I contributed to promoting events, creating buzz across campus and encouraging student participation. It was a great opportunity to experience the planning and publicity behind a large-scale university festival while developing my creativity, communication and teamwork skills.' },
  {
  key: 'csi',
  title: 'CSI VIT Vellore Chapter – Junior Core (Management)',
  detail: 'Computer Society of India, VIT Vellore Chapter',
  about: 'Proud to be part of the Junior Core team of the Computer Society of India (CSI), VIT Vellore Chapter, in the Management domain. Being involved in the chapter gives me the opportunity to contribute to the planning and coordination of activities, support events and initiatives, and collaborate with fellow members. It is an experience that allows me to explore the organisational side of student communities while strengthening my teamwork, communication and management skills.'
},
{
  key: 'siam',
  title: 'SIAM VIT Vellore – Junior Core',
  detail: 'Society for Industrial and Applied Mathematics',
  about: 'Part of the Junior Core team of the Society for Industrial and Applied Mathematics (SIAM), VIT Vellore Student Chapter. Exploring the intersection of mathematics, computing and real-world applications while being part of an academic student community.'
},
{
  key: 'technomax',
  title: 'IT Support Intern – TECHNOMAX Middle East Engg LLC',
  detail: 'Summer Internship',
  about: 'Gained first-hand exposure to IT support within a professional workplace, while also exploring the organisation’s business workflows and day-to-day operations. Learned about industry-specific operational tools and drilling equipment, gaining a broader understanding of how technology, equipment and business functions work together to keep an organisation running smoothly.'
},
]