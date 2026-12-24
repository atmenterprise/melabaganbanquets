import { features } from './features';

/** Fact made from the feature with this `highlight`, so its text is written only once. */
const fromFeature = (highlight) => ({
  value: highlight,
  label: features.find((feature) => feature.highlight === highlight).shortDescription,
});

/** Figures that always stay in the row under the header photos. */
export const fixedFacts = [
  { value: '8,000+', label: 'sq. ft. air-conditioned banquet hall' },
  { value: '500+', label: 'guests hosted comfortably' },
];

/** The two places beside them, each cycling through its own list. */
export const cyclingFacts = [
  [
    { value: 'Lawn', label: 'sprawling and green, right beside the hall' },
    ...['Caterers', 'Valet Parking', 'Security', 'Easy Access'].map(fromFeature),
  ],
  [
    { value: 'Temple', label: 'a serene complex within the premises' },
    ...['Decorators', 'Rooms', 'Wi-Fi', 'Transport'].map(fromFeature),
  ],
];
