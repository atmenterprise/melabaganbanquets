import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SubpageHeader from './SubpageHeader';

/**
 * Layout of the FAQ, privacy policy and disclaimer pages: a list of contents
 * beside the text. Each section is { id, title, content }. Its id must not match
 * a home page section, or the main menu would highlight that link.
 */
export default function InfoPage({ title, subtitle, sections }) {
  useDocumentTitle(title);

  return (
    <>
      <SubpageHeader title={title} subtitle={subtitle} />
      <div className="container info-page">
        <nav className="info-contents" aria-label="On this page">
          <h2>On this page</h2>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="info-text">
          {sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
