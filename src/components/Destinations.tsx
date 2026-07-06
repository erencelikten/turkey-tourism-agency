import { useEffect, useRef } from 'react';

const destinations = [
  {
    id: 1,
    title: 'Istanbul',
    subtitle: 'Where Continents Meet',
    image: '/assets/istanbul.jpg',
  },
  {
    id: 2,
    title: 'Bodrum',
    subtitle: 'The Turquoise Coast',
    image: '/assets/bodrum.jpg',
  },
  {
    id: 3,
    title: 'Sümela',
    subtitle: 'Mysterious Monasteries',
    image: '/assets/trabzon.jpg',
  },
  {
    id: 4,
    title: 'Göbeklitepe',
    subtitle: 'Zero Point in Time',
    image: '/assets/sanliurfa.jpg',
  },
  {
    id: 5,
    title: 'Rize',
    subtitle: 'Lush Green Highlands',
    image: '/assets/rize.jpg',
  },
];

export const Destinations = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.dest-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-slide-up');
                (card as HTMLElement).style.opacity = '1';
              }, index * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="destinations" className="section container" ref={sectionRef}>
      <h2 className="heading-2">Trending Destinations</h2>
      <p className="text-lg" style={{ marginTop: '16px', maxWidth: '600px' }}>
        Explore our handpicked selection of the most stunning locations across Turkey. 
        Each destination offers a unique blend of history, culture, and natural beauty.
      </p>

      <div className="destinations-grid">
        {destinations.map((dest) => (
          <div key={dest.id} className="dest-card" style={{ opacity: 0 }}>
            <img src={dest.image} alt={dest.title} className="dest-img" />
            <div className="dest-overlay">
              <div className="dest-info">
                <div>
                  <div className="dest-subtitle">{dest.subtitle}</div>
                  <h3 className="dest-title">{dest.title}</h3>
                </div>
                <div className="dest-explore">
                  Explore <span>→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
