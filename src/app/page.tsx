import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.scss';
import { ReviewsCarousel } from '@/components/sections/ReviewsCarousel';

const tours = [
  {
    id: 'downtown-food-tour',
    title: 'Downtown Food Tour',
    description:
      'Explore the heart of Austin with stops at 5 iconic restaurants. Sample tacos, BBQ, and local craft beverages.',
    duration: '3 hours',
    price: '$79',
    image: '/images/tour-group-dining.jpg',
  },
  {
    id: 'east-austin-adventure',
    title: 'East Austin Adventure',
    description:
      'Discover the trendy East Side with visits to food trucks, breweries, and hidden culinary gems.',
    duration: '3.5 hours',
    price: '$89',
    image: '/images/tonys-tacos-walking.jpg',
  },
  {
    id: 'south-congress-experience',
    title: 'South Congress Experience',
    description:
      'Walk the famous SoCo strip and taste the flavors that make this neighborhood legendary.',
    duration: '2.5 hours',
    price: '$69',
    image: '/images/tour-group-street.jpg',
  },
];

const features = [
  {
    title: 'Local Experts',
    description: 'Our guides are passionate Austinites who know the food scene inside and out.',
  },
  {
    title: 'Small Groups',
    description: 'Intimate tours with no more than 12 guests for a personalized experience.',
  },
  {
    title: 'All-Inclusive',
    description: 'Food tastings, beverages, and insider knowledge all included in one price.',
  },
  {
    title: 'Flexible Booking',
    description: 'Free cancellation up to 24 hours before your tour starts.',
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={`hero ${styles.hero}`}>
        <Image
          src="/images/hero-background.jpg"
          alt="Food tour dining experience"
          fill
          className={`heroImage ${styles.heroImage}`}
          priority
        />
        <div className={`heroOverlay ${styles.heroOverlay}`} />
        <div className={`container heroContent ${styles.heroContent}`}>
          <h1 className={`heroTitle ${styles.heroTitle}`}>
            Taste the Best of
            <span className={`heroHighlight ${styles.heroHighlight}`}> Austin</span>
          </h1>
          <p className={`heroSubtitle ${styles.heroSubtitle}`}>
            Join our expert-guided culinary tours and discover why Austin is one of
            America&apos;s top food destinations.
          </p>
          <div className={`heroCta ${styles.heroCta}`}>
            <Link href="/tours" className="btn btn--primary btn--lg">
              Explore Tours
            </Link>
            <Link href="/about" className="btn btn--outline btn--lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className={`section tours ${styles.tours}`}>
        <div className="container">
          <div className={`sectionHeader ${styles.sectionHeader}`}>
            <h2 className="section-title">Popular Tours</h2>
            <p className="lead">
              Choose from our most-loved culinary experiences
            </p>
          </div>
          <div className="grid grid--3">
            {tours.map((tour) => (
              <div key={tour.id} className="card">
                <div className={`tourImageWrapper ${styles.tourImageWrapper}`}>
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    className={`tourImage ${styles.tourImage}`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="card__content">
                  <h3 className="card__title">{tour.title}</h3>
                  <p className="card__description">{tour.description}</p>
                  <div className={`tourMeta ${styles.tourMeta}`}>
                    <span>{tour.duration}</span>
                    <span className={`tourPrice ${styles.tourPrice}`}>{tour.price}/person</span>
                  </div>
                  <Link
                    href={`/tours/${tour.id}`}
                    className="btn btn--primary"
                    style={{ marginTop: '1rem', width: '100%' }}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={`section gallery ${styles.gallery}`}>
        <div className="container">
          <div className={`sectionHeader ${styles.sectionHeader}`}>
            <h2 className="section-title">Tour Highlights</h2>
            <p className="lead">A taste of what awaits you</p>
          </div>
          <div className={`galleryGrid ${styles.galleryGrid}`}>
            <div className={`galleryItem ${styles.galleryItem}`}>
              <Image
                src="/images/seafood-sharing.jpg"
                alt="Sharing fresh seafood"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={`galleryItem ${styles.galleryItem}`}>
              <Image
                src="/images/wine-tasting.jpg"
                alt="Wine and charcuterie tasting"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={`galleryItem ${styles.galleryItem}`}>
              <Image
                src="/images/festival-food-group.jpg"
                alt="Friends enjoying food at a festival"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={`galleryItem ${styles.galleryItem}`}>
              <Image
                src="/images/outdoor-dining.jpg"
                alt="Outdoor dining experience"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`section features ${styles.features}`}>
        <div className="container">
          <div className={`sectionHeader ${styles.sectionHeader}`}>
            <h2 className="section-title">Why Choose Us</h2>
            <p className="lead">
              We&apos;re dedicated to creating unforgettable food experiences
            </p>
          </div>
          <div className="grid grid--4">
            {features.map((feature, index) => (
              <div key={index} className={`featureCard ${styles.featureCard}`}>
                <h3 className={`featureTitle ${styles.featureTitle}`}>{feature.title}</h3>
                <p className={`featureDescription ${styles.featureDescription}`}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews/Trust Section */}
      <section className={`section reviews ${styles.reviews}`}>
        <div className="container">
          <div className={`sectionHeader ${styles.sectionHeader}`}>
            <h2 className="section-title">Loved by Foodies</h2>
            <p className="lead">
              Join hundreds of happy guests who&apos;ve experienced Austin&apos;s best flavors
            </p>
          </div>
          <div className={`reviewsContent ${styles.reviewsContent}`}>
            <div className={`trustBadges ${styles.trustBadges}`}>
              <div className={`trustBadge ${styles.trustBadge}`}>
                <span className={styles.trustIcon}>5.0</span>
                <span className={styles.trustLabel}>Average Rating</span>
              </div>
              <div className={`trustBadge ${styles.trustBadge}`}>
                <span className={styles.trustIcon}>500+</span>
                <span className={styles.trustLabel}>Happy Guests</span>
              </div>
              <div className={`trustBadge ${styles.trustBadge}`}>
                <span className={styles.trustIcon}>50+</span>
                <span className={styles.trustLabel}>Local Partners</span>
              </div>
            </div>

            <ReviewsCarousel />

            <div className={`reviewCta ${styles.reviewCta}`}>
              <p>Been on one of our tours? We&apos;d love to hear about your experience!</p>
              <a
                href="https://www.tripadvisor.com/UserReviewEdit-g30196-d34044663-Taste_of_Austin_Tours-Austin_Texas.html"
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--outline ${styles.reviewBtn}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.598 6 6 0 0 0 4.041-10.43L24 6.647h-4.35a13.573 13.573 0 0 0-7.644-2.352zM6.003 17.205a3.998 3.998 0 1 1 0-7.996 3.998 3.998 0 0 1 0 7.996zm11.992 0a3.998 3.998 0 1 1 0-7.996 3.998 3.998 0 0 1 0 7.996zM6.003 11.21a1.998 1.998 0 1 0 0 3.996 1.998 1.998 0 0 0 0-3.996zm11.992 0a1.998 1.998 0 1 0 0 3.996 1.998 1.998 0 0 0 0-3.996z"/>
                </svg>
                Leave a Review on TripAdvisor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section cta ${styles.cta}`}>
        <div className="container">
          <div className={`ctaContent ${styles.ctaContent}`}>
            <h2>Ready for a Culinary Adventure?</h2>
            <p>
              Book your tour today and experience the flavors that make Austin
              unforgettable.
            </p>
            <Link href="/book" className="btn btn--primary btn--lg">
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
