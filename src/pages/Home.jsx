import { useState } from "react";
import Navbar from "../components/Navbar";
import ShopkeeperIntro from "../components/ShopkeeperIntro";
import VegetableShowcase from "../components/VegetableShowcase";
import VegetableCard from "../components/VegetableCard";
import vegetables from "../data/vegetables";
import "./Home.css";

const savedVegetablesStorageKey = "veggitables-saved";

// Reads saved vegetable IDs from localStorage.
function getSavedVegetableIds() {
  const savedIds = localStorage.getItem(savedVegetablesStorageKey);
  if (!savedIds) {
    return [];
  }

  const parsedIds = JSON.parse(savedIds);
  if (!Array.isArray(parsedIds)) {
    throw new Error("Saved vegetables in localStorage must be an array.");
  }

  const vegetableIds = [];
  for (const id of parsedIds) {
    if (typeof id !== "number") {
      throw new Error("Saved vegetable IDs in localStorage must be numbers.");
    }
    vegetableIds.push(id);
  }
  return vegetableIds;
}

// Returns all vegetables or only those in the selected category.
function getVisibleVegetables(category) {
  if (category === "All") {
    return vegetables;
  }

  const visibleVegetables = [];
  for (const vegetable of vegetables) {
    if (vegetable.category === category) {
      visibleVegetables.push(vegetable);
    }
  }
  return visibleVegetables;
}

// Combines the navbar, introduction, and filterable vegetable cards.
function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedVegetableIds, setSavedVegetableIds] = useState(getSavedVegetableIds);

  // Updates which category is shown in the vegetable section.
  function handleCategoryChange(category) {
    setActiveCategory(category);
  }

  // Toggles a saved vegetable and persists the new list.
  function handleSaveToggle(vegetableId) {
    let updatedIds;
    if (savedVegetableIds.includes(vegetableId)) {
      updatedIds = [];
      for (const id of savedVegetableIds) {
        if (id !== vegetableId) {
          updatedIds.push(id);
        }
      }
    } else {
      updatedIds = [...savedVegetableIds, vegetableId];
    }

    setSavedVegetableIds(updatedIds);
    localStorage.setItem(savedVegetablesStorageKey, JSON.stringify(updatedIds));
  }

  const visibleVegetables = getVisibleVegetables(activeCategory);

  // Builds a card using the current saved state.
  function renderVegetableCard(vegetable) {
    return (
      <VegetableCard
        key={vegetable.id}
        vegetable={vegetable}
        isSaved={savedVegetableIds.includes(vegetable.id)}
        onSaveToggle={handleSaveToggle}
      />
    );
  }

  return (
    <div className="home-page">
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      <main>
        <section className="home-page__top-section">
          <ShopkeeperIntro />
          <VegetableShowcase />
        </section>
        <section className="vegetable-list" aria-labelledby="vegetable-list-title">
          <h2 id="vegetable-list-title">Fresh vegetables</h2>
          <div className="vegetable-list__grid">
            {visibleVegetables.map(renderVegetableCard)}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
