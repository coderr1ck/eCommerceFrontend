import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

function Rating({ value = 0, count = 0 }) {
  const stars = [];
  const fullStars = Math.floor(value);
  const hasHalf = value - fullStars >= 0.5;
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalf ? 1 : 0));

  for (let i = 0; i < fullStars; i++) stars.push(<FaStar key={`star-full-${i}`} className="w-4 sm:w-5 h-4 sm:h-5 text-warning" />);
  if (hasHalf) stars.push(<FaStarHalfAlt key="star-half" className="w-4 sm:w-5 h-4 sm:h-5 text-warning" />);
  for (let i = 0; i < emptyStars; i++) stars.push(<FaRegStar key={`star-empty-${i}`} className="w-4 sm:w-5 h-4 sm:h-5 text-gray-300" />);

  return (
    <div className="flex items-center text-sm sm:text-base">
      <div className="flex">{stars}</div>
      {count > 0 && <span className="ml-2 text-xs sm:text-sm text-muted">({count} reviews)</span>}
    </div>
  );
}

export default Rating;
