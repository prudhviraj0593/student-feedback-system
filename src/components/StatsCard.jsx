import { Star } from "lucide-react";
import { useState } from "react";

export default function RatingStars() {
  const [rating, setRating] = useState(0);

  return (
    <div className="flex gap-2 mt-4">
      {[1,2,3,4,5].map((star) => (
        <Star
          key={star}
          size={28}
          onClick={() => setRating(star)}
          className={`cursor-pointer ${
            rating >= star
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-400"
          }`}
        />
      ))}
    </div>
  );
}