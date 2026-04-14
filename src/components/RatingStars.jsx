import { Star } from "lucide-react";
import { useState } from "react";

export default function RatingStars({ onSubmit, alreadySubmitted }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0 || comment.trim() === "") {
      alert("Please give rating and write feedback.");
      return;
    }

    onSubmit(rating, comment);
    setSubmitted(true);
  };

  if (alreadySubmitted || submitted) {
    return (
      <p className="text-green-600 mt-3 font-semibold">
        ✅ Feedback Submitted
      </p>
    );
  }

  return (
    <div className="mt-3">
      {/* Stars */}
      <div className="flex gap-2 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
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

      {/* Text Area */}
      <textarea
        placeholder="Write your feedback..."
        className="w-full border p-3 rounded mb-3"
        rows="3"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Submit Feedback
      </button>
    </div>
  );
}