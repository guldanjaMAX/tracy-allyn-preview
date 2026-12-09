// Each result supplies an element and shape; site typography and the palette stay shared.
export const surfaces = {
  steel: {
    images: {
      'leader-story': {"file": "story-listening", "width": 1672, "height": 941, "mobileWidth": 762, "mobileHeight": 941, "mobileMaxWidth": 779, "alt": "A colleague listens closely as a teammate pauses across the meeting table."},
      'lover-story': {"file": "story-lover", "width": 1536, "height": 864, "mobileWidth": 800, "mobileHeight": 1112, "mobileMaxWidth": 779, "alt": "Two hands reach toward one another across a sunlit table."},
    },
  },
};

// Points are in drawing order, so the area follows the actual trait values.
export const shapes = {
  square: [
    { trait: 'presence', x: -1, y: -1 },
    { trait: 'attunement', x: 1, y: -1 },
    { trait: 'authority', x: 1, y: 1 },
    { trait: 'steadiness', x: -1, y: 1 },
  ],
};
