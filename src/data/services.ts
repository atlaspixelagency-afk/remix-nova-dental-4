import type { TreatmentSlug } from '../utils/booking';
import { STAR_45_URL, STAR_5_URL, type TestimonialItem } from './siteData';

export interface StageCardData {
  number: string;
  title: string;
  description: string;
  slotClass:
    | 'slot-1-1'
    | 'slot-1-2'
    | 'slot-1-3'
    | 'slot-1-4'
    | 'slot-2-1'
    | 'slot-2-2'
    | 'slot-2-3'
    | 'slot-2-4';
  isFinal?: boolean;
}

export interface ServiceDetailData {
  slug: TreatmentSlug;
  number: string;
  plainTitle: string;
  cardTitlePrimary: string;
  cardTitleSerif?: string;
  cardImgSrc: string;
  cardDescr: string;
  bookingIconUrl: string;
  heroTitleFirst: string;
  heroTitleSerif?: string;
  heroSubtitle: string;
  aboutTitleClass?: string;
  aboutLeadSpan: string;
  aboutBeforeSerif: string;
  aboutSerif: string;
  aboutAfterSerif: string;
  aboutImgSrc: string;
  aboutImgSrcset: string;
  aboutImgAlt: string;
  aboutItem1Class: string;
  aboutItem2Class: string;
  aboutItem3TextClass: 'mw-300' | 'mw-224';
  aboutPoints: [string, string, string];
  stagesTitlePrefix: string;
  stagesTitleSerif: string;
  stagesSubtitle: string;
  stages: StageCardData[];
  testimonialsSubtitle: string;
  testimonials: TestimonialItem[];
}

const MINI_AVATARS = {
  Sophia:
    'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730354c2eebb44a58fe_testimonials-mini-img-1.avif',
  Jessica:
    'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27306fd224473187678f_testimonials-mini-img-2.avif',
  Samantha:
    'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c273039f82e57e3eec96b_testimonials-mini-img-3.avif',
  Amelia:
    'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c2730c1be52cf30101a22_testimonials-mini-img-4.avif',
  Amanda:
    'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a4c27307a20e8c9603bef34_testimonials-mini-img-5.avif',
};

export const SERVICES_LIST: ServiceDetailData[] = [
  {
    slug: 'aesthetic-dentistry',
    number: '(01)',
    plainTitle: 'Aesthetic dentistry',
    cardTitlePrimary: 'Aesthetic',
    cardTitleSerif: 'dentistry',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a4816027ce8bb849db09621_aesthetic%20dentistry.avif',
    cardDescr:
      'Is a harmonious combination of art, science and experience to create your perfect smile.',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5537036086ab815dab681b_Aesthetic%20dentistry%20min.avif',
    heroTitleFirst: 'Aesthetic',
    heroTitleSerif: 'dentistry',
    heroSubtitle: 'Refined smiles, naturally beautiful',
    aboutLeadSpan: 'Aesthetic',
    aboutBeforeSerif: ' dentistry focuses ',
    aboutSerif: 'on enhancing the appearance',
    aboutAfterSerif: ' of your smile while preserving its natural character',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a511e38f296c929b9c74b53_Aesthetic%20dentistry.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a511e38f296c929b9c74b53_Aesthetic%20dentistry-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a511e38f296c929b9c74b53_Aesthetic%20dentistry-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a511e38f296c929b9c74b53_Aesthetic%20dentistry.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1',
    aboutItem2Class: 's-about-item is-2',
    aboutItem3TextClass: 'mw-300',
    aboutPoints: [
      'Use advanced digital planning, minimally invasive techniques, and high-quality materials for precise, personalized treatments.',
      'Correct discoloration, uneven shapes, gaps, and worn teeth that affect the harmony of your smile.',
      'We deliver a balanced, radiant smile that boosts confidence and looks completely natural.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'smile transformation',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Consultation',
        description:
          'We evaluate your smile, listen to your goals, and define the best aesthetic approach for your needs.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Smile Design',
        description:
          'Using digital tools, we create a preview of your future smile, aligning proportions, shape, and color.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(03)',
        title: 'Preparation',
        description:
          'We gently prepare teeth when needed, preserving as much natural structure as possible.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(04)',
        title: 'Treatment',
        description:
          'Procedures such as whitening, veneers, or bonding are performed with precision and care.',
        slotClass: 'slot-2-3',
      },
      {
        number: '(05)',
        title: 'Final Touch',
        description:
          'We refine details and ensure your new smile looks natural, balanced, and comfortable.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote:
          '“The surgical procedure was complex, but the doctors’ care made it smooth. Recovery was faster than expected, and the results are great.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Aesthetic dentistry',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote:
          '“The implantation process was much easier than I expected. The result feels just like a real tooth — I can finally eat and smile without hesitation.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Aesthetic dentistry',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote:
          '“I was dreading my wisdom tooth extraction, but the entire procedure was quick and painless. I couldn’t believe how smooth everything went.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Aesthetic dentistry',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote:
          '“Getting braces was tough at first, but the support from the team made all the difference. After months of dedication, my smile is perfect, and I couldn’t be happier with the results.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Aesthetic dentistry',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote:
          '“My aesthetic dental treatment completely elevated my smile while keeping it effortlessly natural. Every visit felt thoughtful and calm.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Aesthetic dentistry',
      },
    ],
  },
  {
    slug: 'veneers',
    number: '(02)',
    plainTitle: 'Veneers',
    cardTitlePrimary: 'Veneers',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a48163bcf18ea5407e54f9c_veneers.avif',
    cardDescr:
      'Elimination of aesthetic defects of the front teeth: correction of shape, color, elimination of gaps between the teeth.',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5537035842b0f559433b75_Veneers%20min.avif',
    heroTitleFirst: 'Veneers',
    heroSubtitle: 'Natural beauty, perfectly refined',
    aboutLeadSpan: 'Veneers',
    aboutBeforeSerif: ' are thin ceramic shells designed to ',
    aboutSerif: 'enhance the shape, color, and symmetry',
    aboutAfterSerif: ' of your teeth',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a513c4b979a60460b1c9bca_Veneers%20main%20v2.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a513c4b979a60460b1c9bca_Veneers%20main%20v2-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a513c4b979a60460b1c9bca_Veneers%20main%20v2-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a513c4b979a60460b1c9bca_Veneers%20main%20v2.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-70',
    aboutItem2Class: 's-about-item is-2 top-170',
    aboutItem3TextClass: 'mw-300',
    aboutPoints: [
      'Use digital smile design and high-quality ceramics for precise, natural-looking results.',
      'Correct chips, discoloration, gaps, and uneven teeth with long-lasting aesthetic solutions.',
      'Achieve a balanced, bright smile that blends seamlessly with your features.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Veneer Journey',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Consultation',
        description: 'We assess your smile and define your aesthetic goals.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Planning',
        description: 'Digital previews help visualize your future smile.',
        slotClass: 'slot-1-3',
      },
      {
        number: '(03)',
        title: 'Preparation',
        description:
          'We gently prepare teeth when needed, preserving as much natural structure as possible.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Impression',
        description: 'Accurate molds ensure a perfect fit.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Placement',
        description: 'Veneers are carefully bonded for durability.',
        slotClass: 'slot-2-2',
      },
      {
        number: '(06)',
        title: 'Result',
        description: 'Your smile looks natural, refined, and confident.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote:
          '“My veneers look so natural that no one can tell—they just say I look more confident.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Veneers',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“The process was smooth and surprisingly comfortable from start to finish.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Veneers',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“I finally love my smile in photos. Best decision I’ve made.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Veneers',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Everything was explained clearly, and the results exceeded expectations.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Veneers',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“A complete transformation without it feeling artificial.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Veneers',
      },
    ],
  },
  {
    slug: 'wisdom-tooth-extraction',
    number: '(03)',
    plainTitle: 'Wisdom tooth extraction',
    cardTitlePrimary: 'Wisdom tooth',
    cardTitleSerif: 'extraction',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a48165a9c177132067c94a7_wisdom%20%E2%80%A8tooth%20extraction.avif',
    cardDescr: 'Wisdom tooth extraction is not scary: doctors at Nova Dental offer professional help',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a553703324f469b7e8736cf_Wisdom%20tooth%20extraction%20min.avif',
    heroTitleFirst: 'Wisdom Tooth',
    heroTitleSerif: 'Extraction',
    heroSubtitle: 'Comfort first, stress-free care',
    aboutLeadSpan: 'Wisdom',
    aboutBeforeSerif: ' tooth extraction is a routine surgical procedure to ',
    aboutSerif: 'remove problematic or impacted teeth',
    aboutAfterSerif: '',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5244a4cbeb7e4ee66381d2_Wisdom%20Tooth%20Extraction%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5244a4cbeb7e4ee66381d2_Wisdom%20Tooth%20Extraction%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5244a4cbeb7e4ee66381d2_Wisdom%20Tooth%20Extraction%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5244a4cbeb7e4ee66381d2_Wisdom%20Tooth%20Extraction%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-326',
    aboutItem2Class: 's-about-item is-2 top-114',
    aboutItem3TextClass: 'mw-300',
    aboutPoints: [
      'Relieve pain, swelling, and pressure caused by impacted wisdom teeth.',
      'Use modern anesthesia and precise techniques for a comfortable procedure.',
      'Ensure fast healing and prevent future complications.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Extraction Process',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Examination',
        description: 'We evaluate tooth position with imaging.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Planning',
        description: 'Tailored removal approach is defined.',
        slotClass: 'slot-1-2',
      },
      {
        number: '(03)',
        title: 'Anesthesia',
        description: 'The area is fully numbed for comfort.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Removal',
        description: 'The tooth is gently and efficiently extracted.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Recovery',
        description: 'Post-care guidance supports healing.',
        slotClass: 'slot-2-3',
      },
      {
        number: '(06)',
        title: 'Relief',
        description: 'Pain is resolved and oral health restored.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“I was nervous, but it was quick and completely painless.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Wisdom tooth extraction',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“The recovery was easier than I expected.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Wisdom tooth extraction',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“No more pain—such a relief!”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Wisdom tooth extraction',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Professional, calm, and very reassuring team.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Wisdom tooth extraction',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Everything healed perfectly thanks to their guidance.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Wisdom tooth extraction',
      },
    ],
  },
  {
    slug: 'implantation',
    number: '(04)',
    plainTitle: 'Implantation',
    cardTitlePrimary: 'Implantation',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a481673546b582959317b6d_implantation.avif',
    cardDescr:
      'Solving the problem of missing one, several or all teeth. Maximum preservation of existing teeth.',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a553703cd0003a39c9d90a7_Implantation%20min.avif',
    heroTitleFirst: 'Implantation',
    heroSubtitle: 'Strong, lasting tooth replacement',
    aboutLeadSpan: 'Dental',
    aboutBeforeSerif: ' implants replace missing teeth with durable, ',
    aboutSerif: 'natural-looking solutions',
    aboutAfterSerif: ' that restore function.',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5249b8c0f23b51ac64f32a_Implantation%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5249b8c0f23b51ac64f32a_Implantation%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5249b8c0f23b51ac64f32a_Implantation%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5249b8c0f23b51ac64f32a_Implantation%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-110',
    aboutItem2Class: 's-about-item is-2 top-276',
    aboutItem3TextClass: 'mw-300',
    aboutPoints: [
      'Use advanced imaging and precise placement techniques.',
      'Replace missing teeth with stable, long-lasting implant solutions.',
      'Restore chewing function and natural aesthetics.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Implant Journey',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Consultation',
        description: 'We assess bone structure and suitability.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Planning',
        description: 'A personalized implant plan is created.',
        slotClass: 'slot-1-3',
      },
      {
        number: '(03)',
        title: 'Placement',
        description: 'The implant is surgically inserted.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Healing',
        description: 'Bone integrates with the implant securely.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Restoration',
        description: 'A custom crown is attached.',
        slotClass: 'slot-2-2',
      },
      {
        number: '(06)',
        title: 'Result',
        description: 'A fully restored, natural-looking tooth.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Feels just like my natural tooth—completely seamless.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Implantation',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“The process was long but absolutely worth it.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Implantation',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“I can eat normally again without worry.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Implantation',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Everything healed perfectly thanks to their guidance.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Implantation',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“I regained my confidence thanks to implants.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Implantation',
      },
    ],
  },
  {
    slug: 'orthodontic-treatment',
    number: '(05)',
    plainTitle: 'Orthodontic treatment',
    cardTitlePrimary: 'Orthodontic',
    cardTitleSerif: 'treatment',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a48169f0631537f48e2bdba_orthodontic%20treatment.avif',
    cardDescr:
      'Solving problems of the maxillofacial skeleton (teeth alignment, bite correction, joint dysfunction).',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a553703c21902a5a6867545_Orthodontic%20treatment%20min.avif',
    heroTitleFirst: 'Orthodontic',
    heroTitleSerif: 'Treatment',
    heroSubtitle: 'Balance, function, harmony',
    aboutLeadSpan: 'Orthodontic',
    aboutBeforeSerif: ' treatment corrects misaligned teeth and bite issues for ',
    aboutSerif: 'improved health and aesthetics.',
    aboutAfterSerif: '',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53b96f2522de0aaf595beb_Orthodontic%20Treatment%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53b96f2522de0aaf595beb_Orthodontic%20Treatment%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53b96f2522de0aaf595beb_Orthodontic%20Treatment%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53b96f2522de0aaf595beb_Orthodontic%20Treatment%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1',
    aboutItem2Class: 's-about-item is-2 top-170',
    aboutItem3TextClass: 'mw-300',
    aboutPoints: [
      'Use modern orthodontic systems tailored to your lifestyle.',
      'Correct crowding, spacing, and bite irregularities.',
      'Improve both appearance and long-term oral health.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Alignment Process',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Assessment',
        description: 'We analyze bite and alignment.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Planning',
        description: 'Customized correction plan is developed.',
        slotClass: 'slot-1-2',
      },
      {
        number: '(03)',
        title: 'Appliance',
        description: 'Braces or aligners are fitted.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Adjustment',
        description: 'Regular visits guide progress.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Refinement',
        description: 'Final corrections ensure precision.',
        slotClass: 'slot-2-3',
      },
      {
        number: '(06)',
        title: 'Result',
        description: 'Straight, balanced, healthy smile.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“My teeth are finally straight — it changed everything.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Orthodontic treatment',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Comfortable process with clear progress.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Orthodontic treatment',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Worth every visit and every adjustment.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Orthodontic treatment',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Professional guidance from start to finish.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Orthodontic treatment',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“I feel much more confident smiling now.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Orthodontic treatment',
      },
    ],
  },
  {
    slug: 'professional-hygiene',
    number: '(06)',
    plainTitle: 'Professional hygiene',
    cardTitlePrimary: 'Professional',
    cardTitleSerif: 'hygiene',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a4817187c1a18c185383f83_professional%20hygiene.avif',
    cardDescr: 'Procedures designed to prevent the onset and progression of oral diseases.',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a55370327c49757345ae3d5_Professional%20hygiene%20min.avif',
    heroTitleFirst: 'Professional',
    heroTitleSerif: 'Hygiene',
    heroSubtitle: 'Freshness you can feel',
    aboutLeadSpan: 'Professional',
    aboutBeforeSerif: ' hygiene removes plaque and tartar to ',
    aboutSerif: 'maintain oral health',
    aboutAfterSerif: ' and prevent disease.',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53bf71f9e04447acee0a87_Professional%20Hygiene%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53bf71f9e04447acee0a87_Professional%20Hygiene%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53bf71f9e04447acee0a87_Professional%20Hygiene%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53bf71f9e04447acee0a87_Professional%20Hygiene%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-20',
    aboutItem2Class: 's-about-item is-2 top-326',
    aboutItem3TextClass: 'mw-224',
    aboutPoints: [
      'Eliminate buildup that brushing alone cannot remove.',
      'Use gentle ultrasonic and polishing techniques.',
      'Maintain fresh breath and healthy gums.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Hygiene Session',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Checkup',
        description: 'We assess oral health condition.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Scaling',
        description: 'Plaque and tartar are removed.',
        slotClass: 'slot-1-3',
      },
      {
        number: '(03)',
        title: 'Polishing',
        description: 'Teeth are smoothed and cleaned.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Fluoride',
        description: 'Enamel is strengthened and protected.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Advice',
        description: 'Personalized care tips are provided.',
        slotClass: 'slot-2-2',
      },
      {
        number: '(06)',
        title: 'Freshness',
        description: 'Clean, healthy, refreshed smile.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Quick, gentle, and very effective.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Professional hygiene',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“My teeth feel incredibly clean and smooth.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Professional hygiene',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Noticeable difference right after the visit.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Professional hygiene',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Great care and attention to detail.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Professional hygiene',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“I keep coming back regularly—it’s worth it.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Professional hygiene',
      },
    ],
  },
  {
    slug: 'teeth-whitening',
    number: '(07)',
    plainTitle: 'Teeth whitening',
    cardTitlePrimary: 'Teeth',
    cardTitleSerif: 'whitening',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a4817387ce8bb849db0dd76_teeth%20whitening.avif',
    cardDescr: 'Hardware whitening, color improvement - by 1-2 tones, whitening with the Beyond system',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a553703256929bfb294f0ea_Teeth%20whitening%20min.avif',
    heroTitleFirst: 'Teeth',
    heroTitleSerif: 'Whitening',
    heroSubtitle: 'Radiance that stands out',
    aboutTitleClass: 's-about__title mw-90',
    aboutLeadSpan: 'Teeth',
    aboutBeforeSerif: ' whitening safely lightens tooth color, enhancing brightness and ',
    aboutSerif: 'overall smile appearance.',
    aboutAfterSerif: '',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e26e2522de0aaf608cd8_Teeth%20Whitening%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e26e2522de0aaf608cd8_Teeth%20Whitening%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e26e2522de0aaf608cd8_Teeth%20Whitening%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e26e2522de0aaf608cd8_Teeth%20Whitening%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-42',
    aboutItem2Class: 's-about-item is-2 top-257',
    aboutItem3TextClass: 'mw-224',
    aboutPoints: [
      'Remove stains caused by food, drinks, and aging.',
      'Use safe, clinically approved whitening systems.',
      'Achieve noticeable results in a short time.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Whitening Process',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Consultation',
        description: 'We assess suitability and expectations.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Preparation',
        description: 'Teeth are cleaned before treatment.',
        slotClass: 'slot-1-3',
      },
      {
        number: '(03)',
        title: 'Protection',
        description: 'Gums are shielded for safety.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Whitening',
        description: 'Professional gel is applied.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Advice',
        description: 'Results are monitored and adjusted.',
        slotClass: 'slot-2-2',
      },
      {
        number: '(06)',
        title: 'Glow',
        description: 'A visibly brighter, refreshed smile.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“My smile is so much brighter—it’s amazing.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Teeth whitening',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Fast results with no sensitivity.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Teeth whitening',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Exactly the shade I wanted.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Teeth whitening',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Safe and very professional process.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Teeth whitening',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“I feel more confident instantly.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Teeth whitening',
      },
    ],
  },
  {
    slug: 'surgical-dentistry',
    number: '(08)',
    plainTitle: 'Surgical dentistry',
    cardTitlePrimary: 'Surgical',
    cardTitleSerif: 'dentistry',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a48175c7c1a18c185384a5c_surgical%20dentistry.avif',
    cardDescr:
      'The most modern methods of surgical dentistry. Tooth extraction. Treatment of bone loss.',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a553703333bcab360a1d1ec_Surgical%20dentistry%20min.avif',
    heroTitleFirst: 'Surgical',
    heroTitleSerif: 'Dentistry',
    heroSubtitle: 'Precision, safety, expertise',
    aboutLeadSpan: 'Surgical',
    aboutBeforeSerif: ' dentistry includes complex procedures to treat ',
    aboutSerif: 'advanced dental conditions',
    aboutAfterSerif: ' and restore health.',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e4fc57b1163c1b7e7988_Precision%2C%20safety%2C%20expertise%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e4fc57b1163c1b7e7988_Precision%2C%20safety%2C%20expertise%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e4fc57b1163c1b7e7988_Precision%2C%20safety%2C%20expertise%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e4fc57b1163c1b7e7988_Precision%2C%20safety%2C%20expertise%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-166',
    aboutItem2Class: 's-about-item is-2 top-84',
    aboutItem3TextClass: 'mw-224',
    aboutPoints: [
      'Use modern equipment and sterile techniques.',
      'Address complex dental issues with surgical precision.',
      'Ensure safe procedures and smooth recovery.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Surgical Care',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Diagnosis',
        description: 'Detailed examination and imaging.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Planning',
        description: 'A safe surgical strategy is created.',
        slotClass: 'slot-1-2',
      },
      {
        number: '(03)',
        title: 'Preparation',
        description: 'Patient readiness is ensured.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Procedure',
        description: 'Surgery is performed with precision.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Recovery',
        description: 'Healing is monitored carefully.',
        slotClass: 'slot-2-3',
      },
      {
        number: '(06)',
        title: 'Outcome',
        description: 'Restored health and function.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Everything was handled professionally and safely.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Surgical dentistry',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“I felt supported throughout the process.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Surgical dentistry',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Smooth recovery with great follow-up care.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Surgical dentistry',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Highly skilled and reassuring team.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Surgical dentistry',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Excellent results after a complex procedure.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Surgical dentistry',
      },
    ],
  },
  {
    slug: 'braces',
    number: '(09)',
    plainTitle: 'Braces',
    cardTitlePrimary: 'Braces',
    cardImgSrc:
      'https://cdn.prod.website-files.com/6a48115c18373703513bcb43/6a4817790dee13993ef7dd77_braces.avif',
    cardDescr: 'Sometimes miracles happen suddenly, but dental braces work wonders gradually',
    bookingIconUrl:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a5537035d2b7b22e0e58871_Braces%20min.avif',
    heroTitleFirst: 'Braces',
    heroSubtitle: 'Confidence in every step',
    aboutLeadSpan: 'Braces',
    aboutBeforeSerif: ' gradually align teeth and correct bite issues for ',
    aboutSerif: 'long-term oral health.',
    aboutAfterSerif: '',
    aboutImgSrc:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e727d00e55970eb49434_Braces%20main.avif',
    aboutImgSrcset:
      'https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e727d00e55970eb49434_Braces%20main-p-500.avif 500w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e727d00e55970eb49434_Braces%20main-p-800.avif 800w, https://cdn.prod.website-files.com/6a42c6bb158437a90659a312/6a53e727d00e55970eb49434_Braces%20main.avif 896w',
    aboutImgAlt: 'Dental tool polishing white teeth with pink gums visible underneath.',
    aboutItem1Class: 's-about-item is-1 top-90',
    aboutItem2Class: 's-about-item is-2 top-244',
    aboutItem3TextClass: 'mw-224',
    aboutPoints: [
      'Correct misalignment, crowding, and spacing issues.',
      'Use modern, comfortable brace systems.',
      'Deliver reliable and lasting results.',
    ],
    stagesTitlePrefix: 'Stages of your',
    stagesTitleSerif: 'Braces Journey',
    stagesSubtitle:
      'Clear, guided process ensures your journey to a perfect smile is comfortable, predictable, and tailored to you.',
    stages: [
      {
        number: '(01)',
        title: 'Consultation',
        description: 'We assess alignment and needs.',
        slotClass: 'slot-1-1',
      },
      {
        number: '(02)',
        title: 'Fitting',
        description: 'Braces are applied carefully.',
        slotClass: 'slot-1-3',
      },
      {
        number: '(03)',
        title: 'Adjustment',
        description: 'Regular tightening ensures progress.',
        slotClass: 'slot-1-4',
      },
      {
        number: '(04)',
        title: 'Monitoring',
        description: 'Alignment is tracked over time.',
        slotClass: 'slot-2-1',
      },
      {
        number: '(05)',
        title: 'Removal',
        description: 'Braces are removed after correction.',
        slotClass: 'slot-2-2',
      },
      {
        number: '(06)',
        title: 'Smile',
        description: 'Straight, confident, lasting result.',
        slotClass: 'slot-2-4',
        isFinal: true,
      },
    ],
    testimonialsSubtitle:
      'Discover how our patients transformed their smiles and regained confidence through personalized aesthetic treatments.',
    testimonials: [
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“The results were worth the journey.”',
        avatarUrl: MINI_AVATARS.Amelia,
        author: 'Amelia',
        serviceLabel: 'Braces',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Much easier than I expected.”',
        avatarUrl: MINI_AVATARS.Jessica,
        author: 'Jessica',
        serviceLabel: 'Braces',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“I finally have the smile I wanted.”',
        avatarUrl: MINI_AVATARS.Amanda,
        author: 'Amanda',
        serviceLabel: 'Braces',
      },
      {
        starsAlt: '4.5 stars',
        starsUrl: STAR_45_URL,
        quote: '“Great support during the entire process.”',
        avatarUrl: MINI_AVATARS.Samantha,
        author: 'Samantha',
        serviceLabel: 'Braces',
      },
      {
        starsAlt: '5 stars',
        starsUrl: STAR_5_URL,
        quote: '“Professional and encouraging team.”',
        avatarUrl: MINI_AVATARS.Sophia,
        author: 'Sophia',
        serviceLabel: 'Braces',
      },
    ],
  },
];

export type ServicesGridSlot =
  | { kind: 'empty'; key: string }
  | { kind: 'service'; key: string; service: ServiceDetailData };

export const HOME_SERVICES_GRID: ServicesGridSlot[] = [
  { kind: 'service', key: 'aesthetic-dentistry', service: SERVICES_LIST[0] },
  { kind: 'empty', key: 'empty-2' },
  { kind: 'service', key: 'veneers', service: SERVICES_LIST[1] },
  { kind: 'service', key: 'wisdom-tooth-extraction', service: SERVICES_LIST[2] },
  { kind: 'service', key: 'implantation', service: SERVICES_LIST[3] },
  { kind: 'service', key: 'orthodontic-treatment', service: SERVICES_LIST[4] },
  { kind: 'empty', key: 'empty-7' },
  { kind: 'service', key: 'professional-hygiene', service: SERVICES_LIST[5] },
  { kind: 'empty', key: 'empty-9' },
  { kind: 'service', key: 'teeth-whitening', service: SERVICES_LIST[6] },
  { kind: 'service', key: 'surgical-dentistry', service: SERVICES_LIST[7] },
  { kind: 'service', key: 'braces', service: SERVICES_LIST[8] },
];

export function getServiceBySlug(slug: TreatmentSlug): ServiceDetailData {
  return SERVICES_LIST.find((s) => s.slug === slug) ?? SERVICES_LIST[0];
}
