import { useState } from 'react';
import { features } from '../data/features';
import Modal from './common/Modal';
import SectionHeading from './common/SectionHeading';

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(null);

  return (
    <>
      <section id="features" className="bg-primary">
        <div className="container">
          <SectionHeading title="Features" />
        </div>

        <div className="container">
          <div className="feature-container">
            {features.map((feature) => (
              <div
                className="feature text-black"
                key={feature.title}
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveFeature(feature)}
              >
                <div className="feature-icon">
                  <img src={feature.icon} alt={`${feature.title}-icon`} />
                </div>
                <div className="feature-title">{feature.title}</div>
                <div className="feature-description">{feature.shortDescription}</div>
                <span className="feature-readmore">
                  Learn More <i className="bi bi-arrow-right-short" style={{ fontSize: '16px' }}></i>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Details Modal Overlay - Rendered outside the bg-primary section */}
      {activeFeature && (
        <Modal
          title={activeFeature.title}
          onClose={() => setActiveFeature(null)}
          boxStyle={{ maxWidth: '600px' }}
          bodyClassName="text-center"
          bodyStyle={{ padding: '30px 24px' }}
        >
          <div
            className="feature-modal-icon-container"
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}
          >
            <div
              className="feature-icon"
              style={{
                width: '90px',
                height: '90px',
                backgroundColor: 'rgba(125, 20, 36, 0.05)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(125, 20, 36, 0.1)',
                marginBottom: 0,
              }}
            >
              <img
                src={activeFeature.icon}
                alt={activeFeature.title}
                style={{ width: '48px', height: '48px', objectFit: 'contain' }}
              />
            </div>
          </div>
          <p
            className="feature-modal-description"
            style={{
              color: '#3d2b2e',
              fontSize: '15px',
              lineHeight: '1.75',
              margin: '0 auto',
              fontWeight: '400',
            }}
          >
            {activeFeature.description}
          </p>
        </Modal>
      )}
    </>
  );
}
