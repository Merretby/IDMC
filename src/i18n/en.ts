import type { Dict } from './fr'

/* English dictionary: secondary language. Must mirror every key of fr.ts. */

export const en: Dict = {
  meta: {
    siteTitle: 'IDMC — International Dental & Medical Concept',
    ogLocale: 'en_GB',
  },

  nav: {
    home: 'Home',
    about: 'About',
    supply: 'Supply',
    academy: 'Academy',
    solution: 'Solution',
    contactUs: 'Contact Us',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    homeAria: 'IDMC — back to homepage',
    skip: 'Skip to content',
    language: 'Language selection',
    switchTo: { fr: 'Afficher le site en français', en: 'View the website in English' },
    backToTop: 'Back to top',
  },

  footer: {
    description:
      'An integrated healthcare partner bringing together equipment, education and solutions for healthcare professionals and organizations.',
    navigate: 'Navigate',
    divisions: 'Our divisions',
    contact: 'Contact',
    home: 'Home',
    about: 'About IDMC',
    contactLink: 'Contact Us',
    footerNav: 'Footer navigation',
    rights: (year: number) => `© ${year} IDMC — International Dental & Medical Concept. All rights reserved.`,
    backToTop: 'Back to top',
  },

  divisions: {
    supply: {
      baseline: 'Redefining the contours of modern practice',
      description:
        'Providing medical and dental equipment solutions, from sourcing and distribution to installation and after-sales service.',
      services: ['Importation & Distribution', 'Warehouse & Distribution Logistics', 'Installation, Maintenance & After-Sales Service'],
      cta: 'Discover Supply',
      imageAlt: 'A bright, fully equipped dental treatment room',
      role: 'Equip',
      roleText: 'Provide and install the required equipment.',
      short: 'Medical & dental equipment',
    },
    academy: {
      baseline: 'Raising competency standards through a progressive path of excellence',
      description:
        'Supporting healthcare professionals through education, specialized training, and professional development.',
      services: ['Healthcare Management', 'Certifying Training', 'Diploma-Oriented Programmes'],
      cta: 'Discover Academy',
      imageAlt: 'Healthcare professionals attending a training session',
      role: 'Train',
      roleText: 'Support professional training and skills development.',
      short: 'Healthcare education',
    },
    solution: {
      baseline: 'A global integrator for the creation and performance of healthcare structures',
      description:
        'Helping healthcare organizations design, structure, and improve their activities through integrated solutions.',
      services: ['Healthcare Project Development', 'Human Resources Management', 'e-Health Solutions'],
      cta: 'Discover Solution',
      imageAlt: 'A team working together during a planning workshop',
      role: 'Plan & develop',
      roleText: 'Plan and develop the healthcare structure.',
      short: 'Consulting, HR & e-health',
    },
  },

  enquiry: {
    general: { label: 'General Enquiry', hint: 'IDMC as a whole' },
    supply: { label: 'Supply', hint: 'Equipment & quotes' },
    academy: { label: 'Academy', hint: 'Training & programmes' },
    solution: { label: 'Solution', hint: 'Projects, HR & e-health' },
  },

  common: {
    discover: 'Discover',
    learnMore: 'Learn more',
    enquire: 'Enquire',
  },

  home: {
    metaDescription:
      'IDMC — International Dental & Medical Concept. Medical and dental equipment, healthcare education and integrated solutions for healthcare organizations.',
    hero: {
      eyebrow: 'International Dental & Medical Concept',
      title1: 'Inspiring change.',
      title2: 'Improving health.',
      lead: 'Connecting healthcare expertise, advanced medical equipment, and innovative solutions to help healthcare professionals build and develop better healthcare environments.',
      discover: 'Discover IDMC',
      explore: 'Explore Our Divisions',
      imageAlt: 'A modern dental treatment room with clinical equipment',
    },
    intro: {
      eyebrow: 'Who we are',
      title: 'Your Partner in Healthcare Development',
      text: 'International Dental & Medical Concept (IDMC) brings together three complementary areas of expertise: the supply of medical and dental equipment, the training of healthcare professionals, and the development of integrated solutions for healthcare organizations.',
      expertise: {
        supply: 'Medical and dental equipment.',
        academy: 'Healthcare education and professional development.',
        solution: 'Healthcare consulting and digital solutions.',
      },
    },
    divisions: {
      eyebrow: 'Our divisions',
      title: 'Three divisions, one healthcare partner.',
      lead: 'Each division has its own expertise and identity. Together, they cover the full lifecycle of a healthcare activity.',
    },
    approach: {
      eyebrow: 'Integrated approach',
      title: 'Three Areas of Expertise. One Integrated Vision.',
      text: 'From the design of a healthcare project to its equipment and the development of skills, IDMC brings together complementary expertise to support healthcare professionals and organizations.',
      button: "Let's Build Your Project",
      startKicker: 'Starting point',
      startTitle: 'Your healthcare project',
      aria: 'How the three divisions work together on a healthcare project',
    },
    why: {
      eyebrow: 'Why IDMC',
      title: 'A partner built around healthcare.',
      imageAlt: 'Two hands joined in a gesture of care and support',
      items: [
        {
          title: 'Integrated healthcare expertise',
          text: 'One partner across equipment, education and organisation — so every part of a healthcare project speaks the same language.',
        },
        {
          title: 'Medical and dental equipment solutions',
          text: 'Sourcing, distribution, installation and after-sales support, organised around the realities of clinical practice.',
        },
        {
          title: 'Professional development',
          text: 'Training paths that help healthcare professionals and teams strengthen their skills and keep pace with their field.',
        },
        {
          title: 'Healthcare project support',
          text: 'Guidance from the first idea to the opening of a practice or clinic: planning, structuring and coordination.',
        },
        {
          title: 'Digital transformation',
          text: 'e-Health approaches that help organisations improve care pathways, operations and the patient experience.',
        },
      ],
    },
    cta: {
      title: "Let's Shape the Future of Healthcare Together.",
      text: 'Have a healthcare project or looking for the right expertise? Our team is ready to discuss your needs.',
      button: 'Contact Our Team',
    },
  },

  about: {
    metaTitle: 'About',
    metaDescription:
      'About IDMC — International Dental & Medical Concept: three complementary areas of healthcare expertise in equipment supply, professional education and integrated solutions.',
    hero: {
      eyebrow: 'About',
      title: 'About IDMC',
      lead: 'International Dental & Medical Concept (IDMC) is positioned around three complementary areas of healthcare expertise: medical and dental equipment supply, professional healthcare education, and integrated solutions for healthcare organizations.',
      imageAlt: 'Architectural visual of an IDMC building bearing the IDMC logo and tagline',
    },
    context: {
      eyebrow: 'Our context',
      title: 'Healthcare is changing. So are the needs of those who deliver it.',
      p1: 'In Morocco, the healthcare system is going through a decisive turning point. Driven by a far-reaching structural reform, it is moving towards a more integrated model that is firmly centred on the patient.',
      p2: 'In this changing environment, healthcare professionals face major challenges. IDMC was created at the heart of this dynamic, drawing on close to 25 years of expertise, to support them with a detailed, operational understanding of their needs.',
      challengesAria: 'Challenges faced by healthcare professionals',
      challenges: [
        'Evolving organisational models',
        'Stronger quality and compliance requirements',
        'Integration of digital tools',
        'Optimisation of human and financial resources',
      ],
    },
    vm: {
      eyebrow: 'Vision & mission',
      title: 'What drives IDMC',
      visionLabel: 'Our vision',
      visionTitle: 'Inspiring change. Improving health.',
      visionText:
        'To be a committed healthcare partner whose integrated approach contributes to better healthcare environments — for professionals, for organisations and, ultimately, for patients.',
      missionLabel: 'Our mission',
      missionTitle: 'Turning ambitions into concrete solutions.',
      missionText:
        'To support healthcare professionals and organisations with equipment, education and integrated solutions that are aligned with their realities and with the evolution of the sector.',
    },
    approach: {
      eyebrow: 'Our approach',
      title: 'A global capacity for integration.',
      intro: 'Everything IDMC does is centred on four principles.',
      items: [
        {
          title: 'Global integration',
          text: 'Equipment, education and organisational support brought together, so that each project is considered as a whole.',
        },
        {
          title: 'Performance',
          text: 'Solutions designed to help healthcare structures work better — operationally, humanly and financially.',
        },
        {
          title: 'Patient experience',
          text: 'A healthcare model that is increasingly patient-centred calls for environments, teams and tools built around the patient.',
        },
        {
          title: 'Long-term value',
          text: 'Partnerships built to last, with support that continues well beyond the delivery of a project.',
        },
      ],
    },
    divisions: {
      eyebrow: 'Our areas of expertise',
      title: 'Supply. Academy. Solution.',
      intro: 'Three areas of expertise, each with its own team and identity, working towards the same goal.',
    },
    commitment: {
      eyebrow: 'Our commitment',
      title: 'Committed to the development of healthcare.',
      text: 'IDMC is more than a company: it is a committed vision, built on a global capacity for integration and focused on performance, the patient experience and long-term value creation.',
      quote:
        '“Joining IDMC means activating a real lever of acceleration, and choosing a partner able to translate your ambitions into concrete solutions — aligned with your realities and with the evolution of the sector.”',
      role: 'CEO & Co-Founder, IDMC',
    },
    cta: {
      title: "Let's talk about your healthcare project.",
      text: 'Whether you need equipment, training or support for a project, our team will direct you to the right expertise.',
      button: 'Contact IDMC',
    },
  },

  supply: {
    metaTitle: 'Supply — Medical & Dental Equipment',
    metaDescription:
      'IDMC Supply: medical and dental equipment — importation and distribution, warehouse and distribution logistics, installation, maintenance and after-sales service.',
    hero: {
      titleA: 'Equipping Healthcare.',
      titleB: 'Supporting Excellence.',
      text: 'Medical and dental equipment solutions designed to support healthcare professionals and facilities.',
      primary: 'Request a Quote',
      secondary: 'Our services',
    },
    services: {
      eyebrow: 'Our services',
      title: 'From sourcing to after-sales, one point of contact.',
      intro: 'IDMC Supply supports healthcare professionals across the full life of their equipment.',
      items: [
        {
          title: 'Importation & Distribution',
          text: 'Access to a diverse and innovative range of medical and dental devices, built on a broad and carefully selected portfolio of international suppliers who are global leaders in medical devices.',
        },
        {
          title: 'Warehouse & Distribution Logistics',
          text: 'A high-performance logistics platform designed for fast, reliable delivery that meets demanding standards, for controlled distribution across the African continent.',
        },
        {
          title: 'Installation, Maintenance & After-Sales Service',
          text: 'A dedicated set-up and a team of qualified technicians for installation, user onboarding, reliable maintenance and effective warranty follow-up — with continuity and operational excellence in mind.',
        },
      ],
    },
    categories: {
      eyebrow: 'Equipment categories',
      title: 'Areas we equip.',
      lead: 'Illustrative categories of equipment IDMC Supply can help you source. Availability depends on each project — select a category to start an enquiry.',
      subject: (name: string) => `Enquiry: ${name}`,
      ariaPrefix: 'Enquire about',
      items: [
        { name: 'Dental Equipment', alt: 'Dentist treating a patient in a fully equipped dental chair' },
        { name: 'Medical Equipment', alt: 'A clean, equipped medical procedure room' },
        { name: 'Medical Imaging & X-Ray', alt: 'A practitioner reviewing dental X-ray images' },
        { name: 'Dental Instruments', alt: 'Dental practitioner holding examination instruments' },
        { name: 'Sterilization & Hygiene', alt: 'A clean clinical laboratory with equipment' },
        { name: 'Clinical Equipment', alt: 'Clinical team working with monitors and equipment' },
      ],
    },
    process: {
      eyebrow: 'How it works',
      title: 'The Supply process.',
      intro: 'A clear path from your first request to long-term support.',
      aria: 'IDMC Supply process',
      steps: [
        { title: 'Customer Enquiry', text: 'You share your needs, your project and your constraints.' },
        { title: 'Product Selection', text: 'We help identify the equipment suited to your practice.' },
        { title: 'Quotation', text: 'You receive a clear, tailored quotation.' },
        { title: 'Order & Delivery', text: 'Your order is processed and delivered through our logistics.' },
        { title: 'Installation', text: 'Qualified technicians install and hand over the equipment.' },
        { title: 'After-Sales Support', text: 'Maintenance, warranty follow-up and technical support.' },
      ],
    },
    cta: {
      title: 'Looking for Medical or Dental Equipment?',
      text: 'Tell us about your practice or facility and the equipment you are considering. The Supply team will come back to you with a tailored proposal.',
      button: 'Request a Quote',
    },
  },

  academy: {
    metaTitle: 'Academy — Healthcare Education',
    metaDescription:
      'IDMC Academy: healthcare education and professional development — healthcare management, certifying training and diploma-oriented programmes.',
    hero: {
      titleA: 'Knowledge That',
      titleB: 'Advances Healthcare.',
      text: 'Developing healthcare expertise through professional education, specialized training, and continuous learning.',
      primary: 'Contact Academy',
      secondary: 'Our programmes',
    },
    programmes: {
      eyebrow: 'Our programmes',
      title: 'Three ways to grow your expertise.',
      intro: 'A progressive path of excellence, for individual practitioners and for healthcare teams.',
      items: [
        {
          title: 'Healthcare Management',
          text: 'Personalised coaching, individual or collective, to strengthen the performance of healthcare organizations by combining results management, talent development and strategic alignment.',
        },
        {
          title: 'Certifying Training',
          text: 'Professional training programmes, with certification where applicable, designed to strengthen multidisciplinary knowledge and practice through a modern approach led by experienced trainers and opinion leaders.',
        },
        {
          title: 'Diploma-Oriented Programmes',
          text: 'Academic and advanced professional development opportunities: multidisciplinary, post-graduate-level programmes that integrate recent scientific and technological advances, to accelerate skills development.',
        },
      ],
    },
    areas: {
      eyebrow: 'Learning areas',
      title: 'Topics we focus on.',
      lead: 'Illustrative learning areas. Programme content and dates are shared on request — select a topic to ask the Academy team about it.',
      subject: (name: string) => `Learning area: ${name}`,
      ariaPrefix: 'Ask about',
      photos: {
        conference: 'An audience attending a professional conference',
        clinical: 'Two clinicians discussing a digital scan on screen',
        learning: 'Learners working together around a laptop',
      },
      items: [
        { name: 'Clinical Excellence', text: 'Refining clinical practice and patient care.' },
        { name: 'Healthcare Management', text: 'Leading teams, organisations and performance.' },
        { name: 'Medical Technologies', text: 'Mastering equipment and new techniques.' },
        { name: 'Digital Healthcare', text: 'Understanding digital tools and e-health.' },
        { name: 'Professional Development', text: 'Growing skills throughout a career.' },
      ],
    },
    process: {
      eyebrow: 'Your learning path',
      title: 'From discovery to certificate.',
      intro: 'How a training path with IDMC Academy unfolds.',
      aria: 'IDMC Academy process',
      steps: [
        { title: 'Programme Discovery', text: 'Explore the learning paths that match your goals.' },
        { title: 'Registration', text: 'Register individually or on behalf of your team.' },
        { title: 'Confirmation', text: 'Receive confirmation and practical details.' },
        { title: 'Training', text: 'Take part in sessions led by experienced trainers.' },
        { title: 'Evaluation', text: 'Assess acquired knowledge and skills.' },
        { title: 'Certificate', text: 'Receive a certificate, where applicable.' },
      ],
    },
    cta: {
      title: 'Invest in Your Professional Development.',
      text: "Tell us about your goals or your team's training needs. The Academy team will help you find the right path.",
      button: 'Contact Academy',
    },
  },

  solution: {
    metaTitle: 'Solution — Healthcare Consulting & e-Health',
    metaDescription:
      'IDMC Solution: healthcare project development, human resources management and e-health solutions for healthcare organizations.',
    hero: {
      titleA: 'Building Smarter',
      titleB: 'Healthcare Solutions.',
      text: 'Supporting healthcare organizations in the development, organization, and transformation of their structures.',
      primary: 'Discuss Your Project',
      secondary: 'Our service areas',
    },
    services: {
      eyebrow: 'Our services',
      title: 'Creating and improving healthcare structures.',
      intro: 'Three service areas that can be combined to support a healthcare organization through creation, growth and transformation.',
      items: [
        {
          title: 'Healthcare Project Development',
          text: 'As a global integrator of solutions for the creation and performance of healthcare structures, IDMC Solution supports the design, structuring and launch of practices and clinics built to modern standards — from end to end.',
          points: [
            'Healthcare project planning',
            'Facility needs assessment',
            'Organization and operational planning',
            'Project coordination',
          ],
          imageAlt: 'A modern, bright professional interior',
        },
        {
          title: 'Human Resources Management',
          text: 'Strategic management of medical human capital, from identifying talent to integrating it — to build teams that are effective, engaged and aligned with the needs of healthcare structures.',
          points: [
            'Healthcare recruitment support',
            'Team organization',
            'Human resources planning',
            'Professional integration',
          ],
          imageAlt: 'Two colleagues celebrating progress during a meeting',
        },
        {
          title: 'e-Health Solutions',
          text: 'Digital transformation as a lever to optimise care pathways, improve the performance of healthcare structures and enhance the patient experience, through integrated technology approaches.',
          points: [
            'Digital healthcare transformation',
            'Digital patient management concepts',
            'Healthcare technology integration',
            'Digital operational solutions',
          ],
          imageAlt: 'A clinician working on a laptop next to a stethoscope',
        },
      ],
    },
    method: {
      eyebrow: 'Our methodology',
      title: 'A structured path for every project.',
      intro: 'Each engagement follows the same disciplined methodology, adapted to your context.',
      aria: 'IDMC Solution methodology',
      steps: [
        { title: 'Initial Consultation', text: 'A first conversation about your project and ambitions.' },
        { title: 'Needs Assessment', text: 'A detailed review of needs, constraints and context.' },
        { title: 'Proposal', text: 'A tailored proposal and scope of support.' },
        { title: 'Project Planning', text: 'Organisation, timeline and resources defined together.' },
        { title: 'Implementation', text: 'Coordinated delivery with the relevant stakeholders.' },
        { title: 'Follow-up', text: 'Ongoing support to secure lasting results.' },
      ],
    },
    integrated: {
      eyebrow: 'Part of an integrated offer',
      title: 'Your project, supported by all of IDMC.',
      text: 'When a project calls for it, IDMC Solution works hand in hand with IDMC Supply for equipment and with IDMC Academy for team training — one partner, one vision.',
      imageAlt: 'A healthcare professional using a smartphone',
    },
    cta: {
      title: 'Have a Healthcare Project in Mind?',
      text: 'Share your project with the Solution team — whether it is a new practice, a clinic or a transformation of your organization.',
      button: 'Discuss Your Project',
    },
  },

  contact: {
    metaTitle: 'Contact',
    metaDescription:
      'Contact IDMC — International Dental & Medical Concept. Send a general enquiry or reach the Supply, Academy or Solution teams.',
    hero: {
      eyebrow: 'Contact',
      title: 'Contact our team',
      lead: 'Whether you are equipping a practice, training a team or developing a healthcare structure, tell us what you need and the right IDMC team will follow up.',
    },
    direct: {
      title: 'Reach IDMC directly',
      email: 'Email',
      phone: 'Phone',
    },
    teams: {
      title: 'Which team?',
      supply: 'Equipment, quotations, installation and after-sales.',
      academy: 'Training, programmes and professional development.',
      solution: 'Healthcare projects, human resources and e-health.',
    },
    form: {
      typeLegend: 'Type of enquiry',
      name: 'Full name',
      email: 'Email address',
      phone: 'Phone',
      organization: 'Organization',
      subject: 'Subject',
      preferred: 'Preferred way to be contacted',
      preferredOptions: { email: 'By email', phone: 'By phone', either: 'Either is fine' },
      message: 'Your message',
      required: 'Fields marked * are required.',
      sendingTo: 'Sending to:',
      submit: 'Send message',
      sending: 'Sending…',
    },
    errors: {
      name: 'Please enter your full name.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address (e.g. name@clinic.com).',
      phoneInvalid: 'Please enter a valid phone number.',
      phoneRequired: 'Please add a phone number so we can call you.',
      subject: 'Please add a short subject.',
      message: 'Please describe your request in a few words (20 characters minimum).',
    },
    success: {
      thanks: (name: string) => `Thank you, ${name}.`,
      prepared: (team: string) => `Your enquiry for ${team} has been prepared successfully.`,
      demoTitle: 'Demonstration website.',
      demoText: (team: string) =>
        `This prototype does not send messages: nothing has been transmitted to IDMC. In the live website, this form will forward your enquiry to the ${team} team.`,
      summary: { type: 'Enquiry', email: 'Email', organization: 'Organization', subject: 'Subject' },
      again: 'New enquiry',
      home: 'Back to home',
    },
  },

  notFound: {
    metaTitle: 'Page not found',
    metaDescription: 'The page you are looking for does not exist.',
    eyebrow: 'Error 404',
    title: 'This page does not exist.',
    lead: 'The link may be outdated, or the address may contain a typo.',
    home: 'Back to home',
    contact: 'Contact IDMC',
  },
}
