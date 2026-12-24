import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import { galleryImages } from '../data/galleryImages';

const slides = galleryImages.map(({ src, title, description }) => ({
  src: src.replace('.jpg', '-1600.webp'),
  alt: title,
  title,
  description,
}));

/** Full-screen photo viewer with swipe, arrow keys and captions. */
export default function GalleryLightbox({ index, onClose }) {
  return (
    <Lightbox
      open
      index={index}
      close={onClose}
      slides={slides}
      plugins={[Captions]}
      captions={{ descriptionTextAlign: 'center' }}
      controller={{ closeOnBackdropClick: true }}
    />
  );
}
