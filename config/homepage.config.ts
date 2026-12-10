/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["gear","review"],
    guides: ["photography","guide","editing"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Photography Guides & Gear Reviews',
    heroFallbackDescription: 'Gear reviews, shooting guides and editing tutorials for working photographers.',
    heroCtaText: 'Read More',

    featuredEyebrow: 'Through The Lens',
    featuredTitle: 'Featured Shoots',

    destinationsEyebrow: 'Kit',
    destinationsTitle: 'Camera Gear Reviews',
    destinationsSubtitle: 'Cameras, lenses and kit, compared',

    guidesEyebrow: 'Shoot',
    guidesTitle: 'Photography Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Articles',

    emptyStateTitle: 'Developing',
    emptyStateDescription: 'New guides are in the dark room — back shortly.',

    newsletterTitle: 'Make Better Photos',
    newsletterDescription: 'Gear reviews and shooting tips, monthly',
  },
};
