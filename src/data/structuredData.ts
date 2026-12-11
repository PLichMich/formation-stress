export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  name: 'StressAction - Ateliers TCC & Gestion du Stress',
  url: 'https://www.stressaction.be',
  telephone: '+32 486 26 19 79',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rue Joseph Wauters 191',
    postalCode: '7134',
    addressLocality: 'Peronnes-Lez-Binche',
    addressCountry: 'BE',
  },
  areaServed: ['Binche', 'La Louvière', 'Hainaut'],
  description:
    'Ateliers thérapeutiques en groupe basés sur les Thérapies Cognitives et Comportementales (TCC) pour la gestion du stress et la prévention du burnout, éligibles au remboursement réseau Mosaïque.',
};

const centreLesOrangesPlace = {
  '@type': 'Place',
  name: 'Centre Thérapeutique Les Oranges',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rue Joseph Wauters 191',
    postalCode: '7134',
    addressLocality: 'Peronnes-Lez-Binche',
    addressCountry: 'BE',
  },
};

const stressActionProvider = {
  '@type': 'Organization',
  name: 'StressAction - Ateliers TCC & Gestion du Stress',
  url: 'https://www.stressaction.be',
};

export const burnoutCourseSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Comprendre et surmonter le Burnout',
  description:
    "Un parcours structuré en 5 séances basé sur les TCC pour appréhender l'épuisement professionnel dans toute sa complexité, sortir de la culpabilité, apprivoiser le lâcher-prise et rebâtir des frontières saines et durables.",
  url: 'https://www.stressaction.be/formations/burnout',
  inLanguage: 'fr',
  provider: stressActionProvider,
  hasCourseInstance: {
    '@type': 'CourseInstance',
    name: 'Cycle Décembre 2026 — Comprendre et surmonter le Burnout',
    courseMode: 'onsite',
    courseWorkload: 'PT10H',
    startDate: '2026-12-03T09:00:00+01:00',
    endDate: '2027-01-21T11:00:00+01:00',
    location: centreLesOrangesPlace,
    instructor: [
      {
        '@type': 'Person',
        name: 'Michaël Plichart',
        url: 'https://www.stressaction.be/equipe/michael-plichart',
      },
      {
        '@type': 'Person',
        name: 'Alexandre Dulongpont',
      },
    ],
  },
};

export const burnoutEventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Cycle TCC : Comprendre et surmonter le Burnout',
  description:
    'Parcours collectif en 5 séances (jeudis 3/12, 17/12, 07/01, 14/01 et 21/01 de 9h00 à 11h00) animé par Michaël Plichart et Alexandre Dulongpont au Centre Thérapeutique Les Oranges.',
  url: 'https://www.stressaction.be/formations/burnout',
  startDate: '2026-12-03T09:00:00+01:00',
  endDate: '2027-01-21T11:00:00+01:00',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: centreLesOrangesPlace,
  organizer: stressActionProvider,
  performer: [
    {
      '@type': 'Person',
      name: 'Michaël Plichart',
    },
    {
      '@type': 'Person',
      name: 'Alexandre Dulongpont',
    },
  ],
};
