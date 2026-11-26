import { useState } from "react";
import "./ShopkeeperIntro.css";

// Renders the shopkeeper photo, editable introduction, and fresh-vegetable tagline.
function ShopkeeperIntro() {
  const [imageAvailable, setImageAvailable] = useState(true);

  // Shows the photo placeholder when the local image is missing.
  function handleImageError() {
    setImageAvailable(false);
  }

  return (
    <section className="shopkeeper-intro" aria-labelledby="shopkeeper-title">
      <div className="shopkeeper-intro__photo">
        {imageAvailable ? (
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ12u4IvjDG4jXP3Ope-Iw_gTLKwFu_LTnfMFLtwwrdYkKnCxD17bnvlec&s=10"
            alt="Your shopkeeper"
            onError={handleImageError}
          />
        ) : (
          <span className="shopkeeper-intro__photo-placeholder">
            Add shopkeeper photo
          </span>
        )}
      </div>

      <div className="shopkeeper-intro__copy">
        <p className="shopkeeper-intro__eyebrow">Your neighborhood vegetable shop</p>
        <h1 id="shopkeeper-title">Meet Ramesh Kumar</h1>
        <p>
          I bring carefully chosen vegetables to our neighborhood every day.
          Replace this introduction with your own shopkeeper story.
        </p>
        <p className="shopkeeper-intro__tagline">
          Picked fresh, packed with goodness, and brought straight to your table.
        </p>
      </div>
    </section>
  );
}

export default ShopkeeperIntro;
