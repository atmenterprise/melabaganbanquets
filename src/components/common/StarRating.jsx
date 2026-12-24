const STARS = [1, 2, 3, 4, 5];

export default function StarRating() {
  return (
    <span className="stars" role="img" aria-label="5 out of 5 stars">
      {STARS.map((star) => (
        <i key={star} className="bi bi-star-fill"></i>
      ))}
    </span>
  );
}
