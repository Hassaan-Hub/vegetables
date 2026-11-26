import { useState } from "react";
import "./VegetableCard.css";

// Renders one vegetable with its discount, like, save, and buy controls.
function VegetableCard({ vegetable, isSaved, onSaveToggle }) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageAvailable, setImageAvailable] = useState(true);

  // Toggles the liked state for this vegetable.
  function handleLikeToggle() {
    setIsLiked(!isLiked);
  }

  // Shows a text fallback if the vegetable image is missing.
  function handleImageError() {
    setImageAvailable(false);
  }

  // Asks the page to save or unsave this vegetable.
  function handleSaveClick() {
    onSaveToggle(vegetable.id);
  }

  // Shows a simple message because checkout is not available yet.
  function handleBuyClick() {
    window.alert("Checkout will be available later.");
  }

  return (
    <article className="vegetable-card">
      <div className="vegetable-card__image-area">
        {vegetable.discount > 0 && (
          <span className="vegetable-card__discount">{vegetable.discount}% off</span>
        )}
        <button
          className={`vegetable-card__like${isLiked ? " is-liked" : ""}`}
          type="button"
          onClick={handleLikeToggle}
          aria-label={isLiked ? `Unlike ${vegetable.name}` : `Like ${vegetable.name}`}
          aria-pressed={isLiked}
        >
          {isLiked ? "♥" : "♡"}
        </button>
        {imageAvailable ? (
          <img
            className="vegetable-card__image"
            src={vegetable.image}
            alt={vegetable.name}
            onError={handleImageError}
          />
        ) : (
          <div className="vegetable-card__image-fallback" role="img" aria-label={vegetable.name}>
            Image coming soon
          </div>
        )}
      </div>

      <div className="vegetable-card__details">
        <h3>{vegetable.name}</h3>
        <p>Price per kg: {vegetable.pricePerKg}</p>
        <div className="vegetable-card__actions">
          <button
            className="vegetable-card__save"
            type="button"
            onClick={handleSaveClick}
            aria-pressed={isSaved}
          >
            {isSaved ? "Saved" : "Save"}
          </button>
          <button
            className="vegetable-card__buy"
            type="button"
            onClick={handleBuyClick}
          >
            Buy
          </button>
        </div>
      </div>
    </article>
  );
}

export default VegetableCard;
