const STARS = [1, 2, 3, 4, 5];

export default function StarRating() {
  return (
    <div className="star-rating">
      {STARS.map((star) => (
        <i key={star} className="bi bi-star-fill"></i>
      ))}
    </div>
  );
}
