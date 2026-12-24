import { useCallback, useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import { reviews } from '../data/reviews';
import { siteConfig } from '../config';
import CountUp from './common/CountUp';
import Modal from './common/Modal';
import SectionHeading from './common/SectionHeading';
import StarRating from './common/StarRating';

const MAX_PREVIEW_LENGTH = 160;

const METRICS = [
  { value: '4.5', scale: '/ 5.0', label: 'Google Rating', detail: 'Over 100+ reviews' },
  { value: '99%', label: 'Guest Satisfaction', detail: 'Highly recommended venue' },
  { value: '100+', label: 'Successful Events', detail: 'Weddings & Celebrations' },
];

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
        1100: { slidesPerView: 3 },
      },
      pagination: { el: paginationRef.current, clickable: true },
      navigation: { prevEl: prevRef.current, nextEl: nextRef.current },
    });

    return () => swiper.destroy(true, true);
  }, []);

  const closeModal = useCallback(() => setActiveReview(null), []);

  return (
    <section id="testimonial" className="reviews">
      <div className="container">
        <SectionHeading title="What People are Saying" subtitle="Real stories & feedback from our guests" />

        <div className="metrics">
          {METRICS.map(({ value, scale, label, detail }) => (
            <div key={label}>
              <p className="metric-value">
                <CountUp value={value} /> {scale && <small>{scale}</small>}
              </p>
              <p>
                <strong>{label}</strong>
              </p>
              <p>{detail}</p>
            </div>
          ))}
        </div>

        <div className="review-carousel">
          <div className="swiper" ref={carouselRef}>
            <div className="swiper-wrapper">
              {reviews.map((review) => (
                <div className="swiper-slide" key={review.id}>
                  <article className="review-card">
                    <div className="review-author">
                      <span className="avatar notranslate">{getInitials(review.author)}</span>
                      <div>
                        <h3>{review.author}</h3>
                        <StarRating />
                      </div>
                      {review.link ? (
                        <a href={review.link} target="_blank" rel="noopener noreferrer" aria-label="View review on Google">
                          <i className="bi bi-google"></i>
                        </a>
                      ) : (
                        <i className="bi bi-google"></i>
                      )}
                    </div>
                    <p className="review-text">"{truncateText(review.description)}"</p>
                    <div className="review-footer">
                      <span>
                        <i className="bi bi-patch-check-fill"></i> Verified Guest Review
                      </span>
                      <button type="button" className="link-btn" onClick={() => setActiveReview(review)}>
                        {review.description.length > MAX_PREVIEW_LENGTH ? 'Read More' : 'Read Review'}
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" ref={paginationRef}></div>
          </div>
          <button type="button" className="carousel-btn is-prev" ref={prevRef} aria-label="Previous slide">
            <i className="bi bi-chevron-left"></i>
          </button>
          <button type="button" className="carousel-btn is-next" ref={nextRef} aria-label="Next slide">
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        <div className="btn-row">
          <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-red">
            <i className="bi bi-google"></i> <span>View All Google Reviews</span>
          </a>
          <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <i className="bi bi-pencil-square"></i> <span>Write A Review</span>
          </a>
        </div>
      </div>

      {activeReview && (
        <Modal title={activeReview.author} onClose={closeModal} size="small">
          <StarRating />
          <p className="review-full">"{activeReview.description}"</p>
          <div className="review-footer">
            <span>
              <i className="bi bi-patch-check-fill"></i> Verified Google Review
            </span>
            <a
              href={activeReview.link || siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red btn-sm"
            >
              <i className="bi bi-google"></i> <span>View on Google</span>
            </a>
          </div>
        </Modal>
      )}
    </section>
  );
}
