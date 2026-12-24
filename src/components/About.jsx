import { siteConfig } from '../config';
import { AlponaLine, AlponaMedallion } from './common/Alpona';
import Photo from './common/Photo';
import Reveal from './common/Reveal';
import SectionLink from './common/SectionLink';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <AlponaMedallion />
          <Reveal className="about-photo">
            <Photo
              src="/img/web/gallery/2.jpg"
              alt="Ganesha idol under a marigold arch, with a petal rangoli in front"
              sizes="(max-width: 900px) 100vw, 45vw"
              position="50% 70%"
              zoom={1.2}
            />
          </Reveal>
        </div>
        <Reveal className="about-text" delay={0.1}>
          <h2>Welcome to {siteConfig.title}</h2>
          <AlponaLine />
          <p className="about-lead">
            Launched in January 2025 onwards, {siteConfig.title} is Dum Dum's newest and most prestigious venue, crafted
            to host your grandest celebrations and lifetime milestones!
          </p>
          <p>
            Strategically located opposite the Zudio fashion mall on Dum Dum Road (just 10 minutes from the metro/train
            stations and 20 minutes from the airport), our venue offers the perfect blend of modern luxury and
            unparalleled convenience.
          </p>
          <p>
            Our state-of-the-art facilities also include private rooms and a spacious valet drop-off portico, with
            stunning in-house decoration styling and custom gourmet multi-cuisine catering.
          </p>
          <div className="btn-row">
            <SectionLink hash="#contact" className="btn btn-red">
              <i className="bi bi-calendar3-event"></i> <span>Book Site Visit</span>
            </SectionLink>
            <SectionLink hash="#features" className="btn btn-outline">
              <span>View Banquet Features</span>
            </SectionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
