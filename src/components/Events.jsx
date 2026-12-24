import { useUi } from '../context/uiContext';
import { events } from '../data/events';
import EventArt from './common/EventArt';
import Photo from './common/Photo';
import Reveal from './common/Reveal';
import SectionHeading from './common/SectionHeading';
import SectionLink from './common/SectionLink';

export default function Events() {
  const { setContactTab, setEventType } = useUi();

  const planEvent = (title) => {
    setEventType(title);
    setContactTab('form');
  };

  return (
    <section id="events" className="events">
      <div className="container">
        <SectionHeading
          title="Every celebration has a home here"
          subtitle="From the first rice to the golden anniversary, and everything your family or team wants to mark."
        />
        <div className="events-grid">
          {events.map((event) => (
            <Reveal key={event.id} className={`event event-${event.id}`}>
              <div className="event-photo">
                <Photo
                  src={event.image}
                  alt={event.imageAlt}
                  position={event.position}
                  zoom={event.zoom}
                  sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 25vw"
                />
              </div>
              <div className="event-text">
                <EventArt name={event.id} />
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <SectionLink hash="#contact" className="btn btn-text" onNavigate={() => planEvent(event.title)}>
                  <span>Plan this event</span> <i className="bi bi-arrow-right"></i>
                </SectionLink>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
