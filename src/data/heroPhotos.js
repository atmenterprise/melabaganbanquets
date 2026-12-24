/**
 * Photos in the first page tiles. `area` is the place in the grid (see
 * hero.css); each tile changes between its photos, starting with the first.
 * The copies in /img/web/tiles are cropped around the subject, straightened and
 * colour corrected with the settings in scripts/tile-photos.mjs.
 */
export const heroPhotos = [
  {
    area: 'stage',
    photos: [
      {
        src: '/img/web/tiles/22.jpg',
        alt: 'Reception stage covered in pink and white roses, with a golden sofa',
      },
      {
        src: '/img/web/tiles/16.jpg',
        alt: 'Stage with a carved sofa under an arch of red and white flowers',
      },
      {
        src: '/img/web/tiles/21.jpg',
        alt: 'Lawn mandap crowned with roses and draped in deep orange',
      },
    ],
  },
  {
    area: 'hall',
    photos: [
      {
        src: '/img/web/tiles/6.jpg',
        alt: 'Banquet hall with chandeliers and rows of golden chairs',
      },
      {
        src: '/img/web/tiles/25.jpg',
        alt: 'Pink and white balloon arch around a carved sofa',
        position: '50% 75%',
      },
      {
        src: '/img/web/tiles/19.jpg',
        alt: 'Lounge in the hall with white sofas under chandeliers',
        position: '50% 85%',
      },
    ],
  },
  {
    area: 'lawn',
    photos: [
      {
        src: '/img/web/tiles/20.jpg',
        alt: 'Pink and white drapes with fairy lights over the lawn at night',
        hasLights: true,
      },
      {
        src: '/img/web/tiles/4.jpg',
        alt: 'Golden display under an orange and green canopy with fairy lights',
      },
      {
        src: '/img/web/tiles/23.jpg',
        alt: 'Walkway with flower arches, pink drapes and fairy lights',
      },
    ],
  },
  {
    area: 'mandap',
    photos: [
      {
        src: '/img/web/tiles/13.jpg',
        alt: 'Wedding mandap covered in flowers inside the hall',
      },
      {
        src: '/img/web/tiles/17.jpg',
        alt: 'Entrance with hanging flower strings and bright drapes',
      },
      {
        src: '/img/web/tiles/2.jpg',
        alt: 'Ganesha idol in front of orange drapes and flowers',
      },
    ],
  },
  {
    area: 'entrance',
    photos: [
      {
        src: '/img/web/tiles/14.jpg',
        alt: 'Flower arches and fairy lights along the entrance path',
      },
      {
        src: '/img/web/tiles/24.jpg',
        alt: 'Photo corner with marigold strings, embroidered umbrellas and a yellow drape',
      },
      {
        src: '/img/web/tiles/18.jpg',
        alt: 'Glowing butterfly wings in front of flowers and drapes',
      },
    ],
  },
];
