import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setDifficulty, setCategory, initializeGame } from '../redux/gameSlice';
import { Difficulty, Category } from '../redux/types';
import { getTreasuresByDifficultyAndCategory, selectRandomTreasures } from '../utils/helpers';
import './GameConfig.css';

const GameConfig: React.FC = () => {
  const dispatch = useDispatch();
  const [difficulty, setDifficultyState] = useState<Difficulty | null>(null);
  const [category, setCategoryState] = useState<Category | null>(null);

  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];
  const categories: Category[] = ['geography', 'history', 'science', 'literature', 'technology'];

  const handleSelectDifficulty = (diff: Difficulty) => {
    setDifficultyState(diff);
    dispatch(setDifficulty(diff));
  };

  const handleSelectCategory = (cat: Category) => {
    setCategoryState(cat);
    dispatch(setCategory(cat));
  };

  const handleStartGame = () => {
    if (difficulty && category) {
      const treasures = getTreasuresByDifficultyAndCategory(difficulty, category);
      const selectedTreasures = selectRandomTreasures(treasures, 5);
      dispatch(initializeGame({ treasures: selectedTreasures }));
    }
  };

  const isReady = difficulty && category;

  return (
    <div className="game-config">
      <div className="config-container">
        <h1>🗺️ Treasure Hunt Game</h1>
        <p className="subtitle">Select your difficulty and category to begin your adventure!</p>

        <div className="config-section">
          <h2>Difficulty Level</h2>
          <div className="button-group">
            {difficulties.map((diff) => (
              <button
                key={diff}
                className={`difficulty-btn ${difficulty === diff ? 'active' : ''}`}
                onClick={() => handleSelectDifficulty(diff)}
              >
                {diff.charAt(0).toUpperCase() + diff.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="config-section">
          <h2>Category</h2>
          <div className="button-group">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => handleSelectCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <button
          className={`start-btn ${isReady ? 'ready' : 'disabled'}`}
          onClick={handleStartGame}
          disabled={!isReady}
        >
          Start Adventure 🚀
        </button>
      </div>
    </div>
  );
};

export default GameConfig;