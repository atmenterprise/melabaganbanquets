export default function SubpageHeader({ title, subtitle }) {
  return (
    <header className="subpage-header">
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}
