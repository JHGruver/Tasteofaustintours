'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './ReviewsCarousel.module.scss';

interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  tourType: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah M.',
    location: 'Dallas, TX',
    rating: 5,
    text: "Absolutely incredible experience! Our guide knew every hidden gem in Austin. The tacos at the first stop were life-changing, and I loved learning about the history behind each restaurant.",
    tourType: 'Downtown Food Tour',
    date: 'January 2026',
  },
  {
    id: 2,
    name: 'Michael & Lisa R.',
    location: 'Chicago, IL',
    rating: 5,
    text: "We've done food tours in many cities, and this was by far the best. The portions were generous, the guide was entertaining, and we discovered places we never would have found on our own.",
    tourType: 'East Austin Adventure',
    date: 'December 2025',
  },
  {
    id: 3,
    name: 'Jennifer K.',
    location: 'Austin, TX',
    rating: 5,
    text: "Even as a local, I learned so much! Perfect for showing visiting friends around. The BBQ spot alone was worth the entire tour price. Highly recommend!",
    tourType: 'Downtown Food Tour',
    date: 'January 2026',
  },
  {
    id: 4,
    name: 'David T.',
    location: 'San Francisco, CA',
    rating: 5,
    text: "Booked this for my wife's birthday and it exceeded all expectations. Great food, great company, and our guide's passion for Austin's food scene was infectious.",
    tourType: 'South Congress Experience',
    date: 'November 2025',
  },
  {
    id: 5,
    name: 'Amanda & James W.',
    location: 'New York, NY',
    rating: 5,
    text: "The perfect way to spend an afternoon in Austin! We were stuffed by the end but in the best way possible. Already planning to come back for a different tour.",
    tourType: 'East Austin Adventure',
    date: 'December 2025',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className={styles.stars}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill={i < rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={i < rating ? 0 : 2}
          className={styles.star}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <div className={styles.carousel}>
      <div className={styles.track}>
        {reviews.map((review, index) => (
          <div
            key={review.id}
            className={`${styles.slide} ${index === currentIndex ? styles.active : ''}`}
            style={{
              transform: `translateX(${(index - currentIndex) * 100}%)`,
            }}
          >
            <div className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <StarRating rating={review.rating} />
                <span className={styles.tourType}>{review.tourType}</span>
              </div>
              <blockquote className={styles.reviewText}>
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div className={styles.reviewer}>
                <div className={styles.avatar}>
                  {review.name.charAt(0)}
                </div>
                <div className={styles.reviewerInfo}>
                  <span className={styles.reviewerName}>{review.name}</span>
                  <span className={styles.reviewerMeta}>
                    {review.location} &bull; {review.date}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        className={`${styles.navButton} ${styles.prevButton}`}
        onClick={() => {
          prevSlide();
          setIsAutoPlaying(false);
        }}
        aria-label="Previous review"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        className={`${styles.navButton} ${styles.nextButton}`}
        onClick={() => {
          nextSlide();
          setIsAutoPlaying(false);
        }}
        aria-label="Next review"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className={styles.dots}>
        {reviews.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to review ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
