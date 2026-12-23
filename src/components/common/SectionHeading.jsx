import SectionDivider from './SectionDivider';

/** Centred section title with an optional subtitle and the decorative divider. */
export default function SectionHeading({ title, subtitle, highlight = false }) {
  return (
    <div className="row">
      <div className="col-lg-12 text-center">
        <h2 className={`section-heading ${highlight ? 'highlight' : ''}`}>{title}</h2>
        {subtitle && <h4 className="text-muted">{subtitle}</h4>}
        <SectionDivider />
      </div>
    </div>
  );
}
