import { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import { reviews } from '../data/reviews';
import { siteConfig } from '../config';
import SectionHeading from './common/SectionHeading';
import StarRating from './common/StarRating';

const MAX_PREVIEW_LENGTH = 160;

// Shorten long reviews to keep the carousel cards the same height
const truncateText = (text) =>
  text.length <= MAX_PREVIEW_LENGTH ? text : `${text.slice(0, MAX_PREVIEW_LENGTH).trim()}...`;

const getInitials = (name) => {
  const [first, second] = name.split(' ');
  return `${first[0]}${second ? second[0] : ''}`.toUpperCase();
};

export default function Testimonial() {
  const carouselRef = useRef(null);
  const paginationRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [activeReview, setActiveReview] = useState(null);

  useEffect(() => {
    const swiper = new Swiper(carouselRef.current, {
      modules: [Navigation, Pagination],
      slidesPerView: 1,
      spaceBetween: 30,
      grabCursor: true,
      loop: true,
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
      pagination: { el: paginationRef.current, clickable: true },
      navigation: { prevEl: prevRef.current, nextEl: nextRef.current },
    });

    return () => swiper.destroy(true, true);
  }, []);

  const closeModal = () => setActiveReview(null);

  return (
    <section id="testimonial">
      <div className="container">
        {/* Section Heading */}
        <SectionHeading title="What People are Saying" subtitle="Real stories & feedback from our guests" />

        {/* Testimonial Metrics Row */}
        <div className="testimonial-metrics-row">
          <div className="metric-card google-rating">
            <div className="metric-icon-box">
              <i className="bi bi-google"></i>
            </div>
            <div className="metric-info">
              <div className="metric-top">
                <span className="metric-value">4.5</span>
                <span className="metric-scale">/ 5.0</span>
              </div>
              <p className="metric-label">Google Rating</p>
              <p className="metric-subtext">Over 100+ reviews</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon-box">
              <i className="bi bi-patch-check"></i>
            </div>
            <div className="metric-info">
              <span className="metric-value">99%</span>
              <p className="metric-label">Guest Satisfaction</p>
              <p className="metric-subtext">Highly recommended venue</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon-box">
              <i className="bi bi-calendar-check"></i>
            </div>
            <div className="metric-info">
              <span className="metric-value">100+</span>
              <p className="metric-label">Successful Events</p>
              <p className="metric-subtext">Weddings & Celebrations</p>
            </div>
          </div>
        </div>

        {/* Swiper Carousel Wrapper */}
        <div className="testimonial-carousel-wrapper">
          <div className="testimonial swiper" ref={carouselRef}>
            <div className="swiper-wrapper">
              {reviews.map((item) => {
                const isTruncated = item.description.length > MAX_PREVIEW_LENGTH;
                return (
                  <div className="swiper-slide" key={item.id}>
                    <div
                      onClick={() => setActiveReview(item)}
                      className="review-carousel-card"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setActiveReview(item);
                      }}
                    >
                      {/* Card Header Info */}
                      <div className="card-top-row">
                        <div className="author-avatar-circle">{getInitials(item.author)}</div>
                        <div className="author-meta">
                          <h4 className="author-name">{item.author}</h4>
                          <StarRating />
                        </div>
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="google-badge-icon clickable"
                            onClick={(e) => e.stopPropagation()}
                            title="View review on Google"
                          >
                            <i className="bi bi-google"></i>
                          </a>
                        ) : (
                          <div className="google-badge-icon">
                            <i className="bi bi-google"></i>
                          </div>
                        )}
                      </div>

                      {/* Card Quote Text - Truncated for equal heights */}
                      <p className="review-quote-text">"{truncateText(item.description)}"</p>

                      {/* Verified Verification Badge */}
                      <div className="verified-row">
                        <div className="verified-badge-left">
                          <i className="bi bi-patch-check-fill"></i>
                          <span>Verified Guest Review</span>
                        </div>
                        <span className="click-to-read-more">
                          {isTruncated ? 'Read More' : 'Read Review'} <i className="bi bi-chat-left-text-fill"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Bullet Points */}
            <div className="swiper-pagination" ref={paginationRef}></div>
          </div>

          {/* Custom navigation buttons */}
          <button type="button" className="testimonial-nav-btn prev-btn" ref={prevRef} aria-label="Previous slide">
            <i className="bi bi-chevron-left"></i>
          </button>
          <button type="button" className="testimonial-nav-btn next-btn" ref={nextRef} aria-label="Next slide">
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        {/* Bottom actions */}
        <div className="reviews-actions-row">
          <a
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-review-primary"
          >
            <i className="bi bi-google"></i> View All Google Reviews
          </a>
          <a
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-review-secondary"
          >
            <i className="bi bi-pencil-square"></i> Write A Review
          </a>
        </div>
      </div>

      {/* Premium Review Pop-up Modal */}
      {activeReview && (
        <div className="testimonial-modal-overlay" onClick={closeModal}>
          <div className="testimonial-modal-card" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button className="testimonial-modal-close" onClick={closeModal} aria-label="Close modal">
              <i className="bi bi-x-lg"></i>
            </button>

            {/* Header info */}
            <div className="testimonial-modal-header">
              <div className="author-avatar-circle large">{getInitials(activeReview.author)}</div>
              <div className="author-meta">
                <h3 className="modal-author-name">{activeReview.author}</h3>
                <StarRating />
              </div>
              <div className="google-badge-icon large">
                <i className="bi bi-google"></i>
              </div>
            </div>

            {/* Quote body - untruncated */}
            <div className="testimonial-modal-body">
              <i className="bi bi-quote quote-icon-modal"></i>
              <p className="modal-review-text">"{activeReview.description}"</p>
            </div>

            {/* Footer verification & Google redirect CTA */}
            <div className="testimonial-modal-footer">
              <div className="verified-badge-left">
                <i className="bi bi-patch-check-fill"></i>
                <span>Verified Google Review</span>
              </div>
              <a
                href={activeReview.link || siteConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-modal-google"
              >
                <i className="bi bi-google"></i> View on Google
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
