import type { DoctorSlug } from '../utils/booking';

export interface SiteContactConfig {
  /** Digits-only international WhatsApp number (no '+', spaces, or dashes). */
  whatsappNumber: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: string;
}

export const SITE_CONFIG: SiteContactConfig = {
  // Reuses the clinic's existing configured phone number (+1 (555) 123-4567).
  // Replace with a real WhatsApp-enabled international number (digits only) before launch.
  whatsappNumber: '15551234567',
  phoneDisplay: '+1 (555) 123-4567',
  phoneHref: 'tel:+15551234567',
  email: 'hello@novadental.com',
  address: '123 Smile Avenue, NY 10001',
};

export const STAR_5_URL =
  'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2ac096de74d658d33b02_stars-5.svg';
export const STAR_45_URL =
  'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2cada4ea4d771030db6e_stars-4.svg';

export const TESTIMONIALS_BIG_IMAGES = {
  primary: {
    src: 'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730db9083e06c9901c5_testimonials-img-1.avif',
    srcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730db9083e06c9901c5_testimonials-img-1-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730db9083e06c9901c5_testimonials-img-1-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730db9083e06c9901c5_testimonials-img-1-p-1080.avif 1080w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730db9083e06c9901c5_testimonials-img-1.avif 1352w',
    alt: 'Close-up of a dental patient sitting in a clinic chair as a dentist examines her teeth, with another person standing nearby and watching closely.',
    width: 676,
    height: 312,
  },
  secondary: {
    src: 'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27305b12fcf5c1a2cf5f_testimonials-img-2.avif',
    srcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27305b12fcf5c1a2cf5f_testimonials-img-2-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27305b12fcf5c1a2cf5f_testimonials-img-2.avif 668w',
    alt: 'Close-up of a smiling young woman with braces and light freckles on her face.',
    width: 334,
    height: 334,
  },
};

export interface WhyUsCardData {
  number: string;
  bgText: string;
  title: string;
  description: string;
  label: string;
  imgSrc: string;
  imgSrcset: string;
  imgAlt: string;
  isFirst?: boolean;
}

export const WHY_US_CARDS: WhyUsCardData[] = [
  {
    number: '(01)',
    bgText: 'Experienced Professionals',
    title: 'Experienced Professionals',
    description:
      'Our skilled team brings years of experience and the latest advancements to deliver effective, innovative dental care for a confident smile.',
    label: '(Precision & Trust)',
    imgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d957f57e3e093e0c6c_Experienced%20Professionals%20Image.avif',
    imgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d957f57e3e093e0c6c_Experienced%20Professionals%20Image-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d957f57e3e093e0c6c_Experienced%20Professionals%20Image-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d957f57e3e093e0c6c_Experienced%20Professionals%20Image.avif 930w',
    imgAlt:
      'Two smiling women standing side by side, one wearing a white chef coat and the other a white blouse.',
    isFirst: true,
  },
  {
    number: '(02)',
    bgText: 'State-of-the-Art Technology',
    title: 'State-of-the-Art Technology',
    description:
      'We utilize the latest advancements and state-of-the-art technology to ensure accurate diagnostics and effective treatments for optimal patient care.',
    label: '(Cutting-Edge Perfection)',
    imgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebec9a_State-of-the-Art%20Technology%20Image.avif',
    imgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebec9a_State-of-the-Art%20Technology%20Image-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebec9a_State-of-the-Art%20Technology%20Image-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebec9a_State-of-the-Art%20Technology%20Image.avif 930w',
    imgAlt: 'Dentist showing dental X-ray on tablet to a patient in a clinic.',
  },
  {
    number: '(03)',
    bgText: 'Comfort-Focused Care',
    title: 'Comfort-Focused Care',
    description:
      'Every detail of our clinic is thoughtfully designed to put you at ease, combining gentle clinical techniques with a serene, reassuring atmosphere.',
    label: '(Smiles with Ease)',
    imgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebecb0_Comfort-Focused%20Care%20Image.avif',
    imgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebecb0_Comfort-Focused%20Care%20Image-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebecb0_Comfort-Focused%20Care%20Image-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7d9888ea9beabebecb0_Comfort-Focused%20Care%20Image.avif 930w',
    imgAlt:
      'Dentist wearing gloves and mask examines patient’s teeth using a dental microscope with teeth image on screen.',
  },
  {
    number: '(04)',
    bgText: 'Patient-Centered Approach',
    title: 'Patient-Centered Approach',
    description:
      'Your health and satisfaction are our top priority. We take the time to listen to your concerns and tailor our treatments to your needs.',
    label: '(Focused on You)',
    imgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7dabdb50aff9fc42c75_Patient-Centered%20Approach%20Image.avif',
    imgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7dabdb50aff9fc42c75_Patient-Centered%20Approach%20Image-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7dabdb50aff9fc42c75_Patient-Centered%20Approach%20Image-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4bf7dabdb50aff9fc42c75_Patient-Centered%20Approach%20Image.avif 930w',
    imgAlt: 'Smiling woman being examined with a dental shade guide by a gloved hand in a clinic.',
  },
];

export interface TestimonialItem {
  starsAlt: string;
  starsUrl: string;
  quote: string;
  avatarUrl: string;
  author: string;
  serviceLabel: string;
}

export const HOME_TESTIMONIALS: TestimonialItem[] = [
  {
    starsAlt: '5 stars',
    starsUrl: STAR_5_URL,
    quote:
      '“The implantation process was much easier than I expected. The result feels just like a real tooth — I can finally eat and smile without hesitation.”',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730354c2eebb44a58fe_testimonials-mini-img-1.avif',
    author: 'Sophia',
    serviceLabel: 'Implantation',
  },
  {
    starsAlt: '4.5 stars',
    starsUrl: STAR_45_URL,
    quote:
      '“The surgical procedure was complex, but the doctors’ care made it smooth. Recovery was faster than expected, and the results are great.”',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27306fd224473187678f_testimonials-mini-img-2.avif',
    author: 'Jessica',
    serviceLabel: 'Surgical dentistry',
  },
  {
    starsAlt: '4.5 stars',
    starsUrl: STAR_45_URL,
    quote:
      '“I was dreading my wisdom tooth extraction, but the entire procedure was quick and painless. I couldn’t believe how smooth everything went.”',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c273039f82e57e3eec96b_testimonials-mini-img-3.avif',
    author: 'Samantha',
    serviceLabel: 'Wisdom tooth extraction',
  },
  {
    starsAlt: '4.5 stars',
    starsUrl: STAR_45_URL,
    quote:
      '“My veneers look incredibly natural and completely transformed my smile. The whole process was comfortable, and I couldn’t be happier with the result.”',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730c1be52cf30101a22_testimonials-mini-img-4.avif',
    author: 'Amelia',
    serviceLabel: 'Veneers',
  },
  {
    starsAlt: '5 stars',
    starsUrl: STAR_5_URL,
    quote:
      '“Getting implantation was tough at first, but the support from the team made all the difference. After months of dedication, my smile is perfect, and I couldn’t be happier with the results.”',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27307a20e8c9603bef34_testimonials-mini-img-5.avif',
    author: 'Amanda',
    serviceLabel: 'Braces',
  },
];

export interface TeamMemberData {
  slug: DoctorSlug;
  name: string;
  role: string;
  specializations: string[];
  portraitUrl: string;
  avatarUrl: string;
  width: number;
  height: number;
  bio: string;
}

export const TEAM_MEMBERS: TeamMemberData[] = [
  {
    slug: 'emily-peterson',
    name: 'Emily Peterson',
    role: 'Senior General Dentist',
    specializations: ['Cavity Treatment', 'Endodontics', 'Tooth Restoration'],
    portraitUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa2283692c5e78e6a921c8d_team-img-1.avif',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa229a0982135698a8b2683_Emily%20Peterson%20min.avif',
    width: 426,
    height: 479,
    bio: 'Dr. Emily Peterson has over 10 years of experience, specializing in personalized care. She focuses on individualized treatment in a calm environment and emphasizes prevention and oral hygiene.',
  },
  {
    slug: 'adrian-keller',
    name: 'Lucas Marin',
    role: 'Senior General Dentist',
    specializations: ['Cavity Treatment', 'Endodontics', 'Tooth Restoration'],
    portraitUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa228373e2d920388efaa1d_team-img-2.avif',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa229a0664cbae0a18b4923_Lucas%20Marin%20min.avif',
    width: 426,
    height: 479,
    bio: 'Dr. Lucas Marin has over 10 years of experience, specializing in personalized care. He focuses on individualized treatment in a calm environment and emphasizes prevention and oral hygiene.',
  },
  {
    slug: 'olivia-hartman',
    name: 'Olivia Hartman',
    role: 'Aesthetic Dentistry Specialist',
    specializations: ['Digital Smile Design', 'Whitening', 'Cosmetic restoration'],
    portraitUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa22836d6f726e3d41b7430_team-img-3.avif',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa229a0b8d93f71a9b6c08f_Olivia%20Hartman%20min.avif',
    width: 425,
    height: 479,
    bio: 'Dr. Olivia Hartman focuses on creating natural-looking results that enhance each patient’s unique features. She blends modern technology with artistic vision for refined outcomes.',
  },
  {
    slug: 'marcus-bennett',
    name: 'Marcus Bennett',
    role: 'Cosmetic Dentist',
    specializations: ['Dental Bonding', 'Veneers', 'Smile Makeovers'],
    portraitUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa22836a8abaa52db92537a_team-img-4.avif',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa229a088aa8876c22fbe1e_Marcus%20Bennett%20min.avif',
    width: 426,
    height: 479,
    bio: 'Dr. Marcus Bennett specializes in advanced cosmetic procedures, helping patients achieve balanced and harmonious smiles. He is known for his attention to detail and minimally invasive techniques.',
  },
  {
    slug: 'liam-brooks',
    name: 'Liam Brooks',
    role: 'Restorative & Cosmetic Dentist',
    specializations: ['Crowns', 'Veneers', 'Full Smile Rehabilitation'],
    portraitUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa22836b551af74c20227e1_team-img-5.avif',
    avatarUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6aa2299f085baf5a96f7a936_Liam%20Brooks%20min.avif',
    width: 426,
    height: 479,
    bio: 'Dr. Liam Brooks combines restorative expertise with aesthetic dentistry to improve both function and appearance. He prioritizes long-term results and patient comfort.',
  },
];

export interface LegalSection {
  caption: string;
  headingLines: string[];
  paragraphs: Array<{
    parts: Array<{ text: string; href?: string }>;
  }>;
}

export interface LegalPageContent {
  titleFirst: string;
  titleSecond: string;
  updatedAt: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY_CONTENT: LegalPageContent = {
  titleFirst: 'Privacy',
  titleSecond: 'Policy',
  updatedAt: 'Last updated September 4, 2026',
  sections: [
    {
      caption: 'Collection',
      headingLines: ['What We Collect, and Why'],
      paragraphs: [
        {
          parts: [
            {
              text: "When you visit our website, book an appointment, or become a patient, we collect information that helps us provide safe and effective care, including contact details, appointment history, medical and dental records, treatment notes, and payment information. We use this to schedule and confirm appointments, deliver the treatment you've asked for, process payments and insurance claims, and follow up on your care.",
            },
          ],
        },
        {
          parts: [
            {
              text: "We only collect what we actually need, and we process it because it's necessary to provide your care or required under professional record-keeping rules.",
            },
          ],
        },
        {
          parts: [
            {
              text: 'From time to time we may use your contact details for appointment reminders or relevant updates. You can opt out any time by letting our front desk know.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Sharing',
      headingLines: ['Who We Share It With,', 'and How Long'],
      paragraphs: [
        {
          parts: [
            {
              text: "We share information only where it's genuinely necessary for your care or for running our practice, such as with dental laboratories preparing your restorations, specialists we refer you to, your insurance provider when processing a claim, and service providers who support our booking, payment, and IT systems under strict confidentiality agreements. We never sell your data to anyone.",
            },
          ],
        },
        {
          parts: [
            {
              text: 'We keep patient records for as long as required by New York dental-practice regulations, typically at least six years after your last visit, and our website uses cookies you can disable in your browser at any time.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Your Rights',
      headingLines: ['Your Rights, and How', 'We Protect Them'],
      paragraphs: [
        {
          parts: [
            {
              text: "You have the right to ask what information we hold about you, request a copy of it, ask us to correct anything that's inaccurate, and request that we delete or restrict information we no longer need to keep. To exercise any of these rights, email ",
            },
            { text: 'hello@novadental.com', href: 'mailto:hello@novadental.com' },
            { text: " and we'll respond within 30 days." },
          ],
        },
        {
          parts: [
            {
              text: 'We protect your information with secure servers, encrypted connections, and restricted staff access, and where a patient is a minor, we apply these same protections with consent from a parent or guardian.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Contact',
      headingLines: ['Updates to This Policy'],
      paragraphs: [
        {
          parts: [
            {
              text: 'We may update this Privacy Policy from time to time to reflect changes in our practices or the law.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'If you have questions about this policy or how we handle your information, reach out to ',
            },
            { text: 'hello@novadental.com', href: 'mailto:hello@novadental.com' },
            { text: ' or ' },
            { text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
            { text: '.' },
          ],
        },
      ],
    },
  ],
};

export const TERMS_CONTENT: LegalPageContent = {
  titleFirst: 'Terms',
  titleSecond: 'and conditions',
  updatedAt: 'Last updated September 4, 2026',
  sections: [
    {
      caption: 'Agreement',
      headingLines: ['Transforming Smiles', 'with Modern Treatments'],
      paragraphs: [
        {
          parts: [
            {
              text: 'By booking an appointment, visiting novadental.com, or otherwise using our services, you agree to be bound by these Terms & Conditions.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'These terms apply in addition to, not in place of, any consent forms you sign in-clinic prior to treatment, and to every patient regardless of how the appointment was booked.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'If you are booking on behalf of a minor or dependent, you confirm you have the authority to accept these terms on their behalf.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Our Services',
      headingLines: ['Real Dentistry,', 'Delivered with Genuine Care'],
      paragraphs: [
        {
          parts: [
            {
              text: 'Nova Dental provides general and aesthetic dentistry, including consultations, cosmetic treatments, and routine care, delivered by licensed practitioners.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'Information published on our website, including treatment descriptions and before/after imagery, is for general guidance only and does not replace an in-person clinical assessment.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'You must provide accurate medical history and keep us updated on any changes. We reserve the right to decline or postpone treatment where it is not clinically appropriate.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Appointments',
      headingLines: ['Book with Confidence,', 'Cancel with Fair Notice'],
      paragraphs: [
        {
          parts: [
            {
              text: "Appointments can be booked online, by phone, or in person. We ask for at least 48 hours' notice to reschedule or cancel.",
            },
          ],
        },
        {
          parts: [
            {
              text: 'Cancellations made with less notice, or missed appointments, may incur a fee up to the value of the reserved slot.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'Repeated late cancellations may result in a non-refundable deposit being required to secure future bookings.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Payments',
      headingLines: ['Clear Fees, Confirmed', 'Before Any Treatment'],
      paragraphs: [
        {
          parts: [
            {
              text: 'Treatment fees are confirmed in writing before any procedure begins, and any changes to scope are re-quoted before we proceed.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'Payment is due at the time of service unless a payment plan has been agreed in advance. We accept major cards and offer instalment plans through our finance partner for eligible treatments.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'Insurance coverage varies by provider and plan, so please confirm your benefits with your insurer before booking. Refunds for cancelled treatments are issued to the original payment method within 10 business days.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Liability',
      headingLines: ['We Care for Accuracy,', 'Within Reasonable Limits'],
      paragraphs: [
        {
          parts: [
            {
              text: 'While we take care to ensure information on this website is accurate, Nova Dental makes no warranty as to its completeness.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'Nothing in this section limits liability for clinical treatment, which is governed separately by your signed informed-consent documentation.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'To the fullest extent permitted by law, Nova Dental is not liable for indirect or consequential loss arising from your use of this website.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Jurisdiction',
      headingLines: ['Governed by New York,', 'Where We Practice'],
      paragraphs: [
        {
          parts: [
            {
              text: 'These terms are governed by the laws of the State of New York, and any disputes arising under them are subject to the exclusive jurisdiction of the courts located in New York County.',
            },
          ],
        },
        {
          parts: [
            {
              text: 'If any provision of these terms is found unenforceable, the remaining provisions continue in full effect.',
            },
          ],
        },
      ],
    },
    {
      caption: 'Updates',
      headingLines: ['Questions?', 'Our Team is Here to Help'],
      paragraphs: [
        {
          parts: [
            { text: 'Reach our front-desk team any time at ' },
            { text: 'hello@novadental.com', href: 'mailto:hello@novadental.com' },
            { text: ' or ' },
            { text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
            { text: ', or visit us at 123 Smile Avenue, New York, NY 10001.' },
          ],
        },
        {
          parts: [
            {
              text: 'Our front desk is open Monday–Saturday, 8am–6pm. For urgent clinical concerns outside these hours, please contact your treating practitioner directly.',
            },
          ],
        },
      ],
    },
  ],
};
