import { AlponaLine } from './Alpona';

/** Section title with an alpona line and an optional subtitle. */
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <AlponaLine />
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
