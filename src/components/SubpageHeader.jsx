export default function SubpageHeader({ title }) {
  return (
    <div className="subpage-header-banner">
      <div className="subpage-header-overlay">
        <div className="subpage-header-content text-center">
          <h1 className="subpage-header-title">{title}</h1>
        </div>
      </div>
    </div>
  );
}
