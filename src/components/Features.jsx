import { useCallback, useState } from 'react';
import { features } from '../data/features';
import Modal from './common/Modal';
import Photo from './common/Photo';
import SectionHeading from './common/SectionHeading';

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(null);
  const closeModal = useCallback(() => setActiveFeature(null), []);

  return (
    <section id="features" className="features">
      <div className="container">
        <SectionHeading title="Everything taken care of" subtitle="Tap a feature to learn more" />
        <div className="features-grid">
          {features.map((feature, index) => (
            <button type="button" className="feature" key={feature.title} onClick={() => setActiveFeature(feature)}>
              {/* The first feature is the hall itself, shown large with a photo */}
              {index === 0 ? (
                <Photo
                  src="/img/web/gallery/5.jpg"
                  alt=""
                  sizes="(max-width: 1000px) 100vw, 50vw"
                  position="42% 50%"
                />
              ) : (
                <i className={`bi ${feature.icon} feature-icon`}></i>
              )}
              <span className="feature-text">
                <strong>{feature.title}</strong>
                <span>{feature.shortDescription}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeFeature && (
        <Modal title={activeFeature.title} onClose={closeModal} size="small">
          <div className="feature-detail">
            <i className={`bi ${activeFeature.icon} feature-icon`}></i>
            <p>{activeFeature.description}</p>
          </div>
        </Modal>
      )}
    </section>
  );
}
