import { useState } from 'react';
import GalleryInstagram from '../components/GalleryInstagram';
import SubpageHeader from '../components/SubpageHeader';
import { galleryImages } from '../data/galleryImages';

export default function PhotoGallery() {
  const [popupImage, setPopupImage] = useState(null);

  const closePopup = () => setPopupImage(null);

  return (
    <section className="bg-light-gallery no-padding" id="photogallery">
      <SubpageHeader title="Photo Gallery" />

      <div className="container photo-gallery-container" style={{ padding: '50px 15px' }}>
        <div className="photo-gallery-grid">
          {galleryImages.map((img) => (
            <div className="image-card" key={img.src} onClick={() => setPopupImage(img)}>
              <img src={img.src} alt={`${img.title} - Melabagan Banquets`} loading="lazy" />
              <div className="image-card-overlay">
                <h4 className="image-card-title">{img.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* React Image Popup Modal */}
        {popupImage && (
          <div className="photo-gallery-container">
            <div className="popup-image-wrapper" onClick={closePopup}>
              <button type="button" className="popup-close-btn" onClick={closePopup} aria-label="Close lightbox">
                <i className="bi bi-x-lg"></i>
              </button>

              <div className="popup-card-container" onClick={(e) => e.stopPropagation()}>
                <div className="popup-image-content">
                  <img src={popupImage.src} alt={popupImage.title} />
                </div>

                <div className="popup-info-panel">
                  <span className="popup-info-category">Gallery Showcase</span>
                  <h2 className="popup-info-title">{popupImage.title}</h2>
                  <div className="popup-info-divider"></div>
                  <p className="popup-info-description">{popupImage.description}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <GalleryInstagram />
    </section>
  );
}
