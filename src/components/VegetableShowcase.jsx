import { useState } from "react";
import "./VegetableShowcase.css";

// Renders one large handcart image or a placeholder until the image is added.
function VegetableShowcase() {
  const [imageAvailable, setImageAvailable] = useState(true);

  // Replaces the handcart image with a placeholder if it cannot be loaded.
  function handleImageError() {
    setImageAvailable(false);
  }

  return (
    <section className="vegetable-showcase" aria-label="Our vegetable handcart">
      {imageAvailable ? (
        <img
          className="vegetable-showcase__image"
          src="/images/thela.png"
          alt="A handcart filled with fresh vegetables"
          onError={handleImageError}
        />
      ) : (
        <div className="vegetable-showcase__placeholder">
          <span className="vegetable-showcase__placeholder-icon" aria-hidden="true">
            🥬
          </span>
          <p>Add your thela photo at public/images/thela.png</p>
        </div>
      )}
    </section>
  );
}

export default VegetableShowcase;
