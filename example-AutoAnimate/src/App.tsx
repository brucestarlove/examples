import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useState } from "react";
import { AutoAnimate } from './components/AutoAnimate';

// A utility function to generate a random number array for the list items.
const generateRandomItems = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    value: Math.floor(Math.random() * 1000) + 1,
  }));
};

function App() {
  const [count, setCount] = useState(0); // original

  const [items, setItems] = useState(generateRandomItems(5));
  const [nextId, setNextId] = useState(5);

  const addItem = () => {
    setItems((currentItems) => [
      ...currentItems,
      { id: nextId, value: Math.floor(Math.random() * 1000) + 1 },
    ]);
    setNextId((currentId) => currentId + 1);
  };

  const removeItem = () => {
    setItems((currentItems) => {
      const randomIndex = Math.floor(Math.random() * currentItems.length);
      return currentItems.filter((_, index) => index !== randomIndex);
    });
  };

  const shuffleItems = () => {
    setItems((currentItems) =>
      [...currentItems].sort(() => Math.random() - 0.5)
    );
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-inter">
        <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
            Auto-Animate Demo
          </h1>

          <div className="flex flex-col sm:flex-row justify-center gap-2 mb-6">
            <button
              onClick={addItem}
              className="px-6 py-2 rounded-full bg-blue-500 text-white font-semibold shadow-md hover:bg-blue-600 transition-colors duration-200"
            >
              Add Item
            </button>
            <button
              onClick={removeItem}
              className="px-6 py-2 rounded-full bg-red-500 text-white font-semibold shadow-md hover:bg-red-600 transition-colors duration-200"
            >
              Remove Random
            </button>
            <button
              onClick={shuffleItems}
              className="px-6 py-2 rounded-full bg-gray-500 text-white font-semibold shadow-md hover:bg-gray-600 transition-colors duration-200"
            >
              Shuffle Items
            </button>
          </div>

          <AutoAnimate as="ul" className="flex flex-col gap-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm"
              >
                <span className="text-lg font-medium text-gray-700">
                  Item ID: {item.id}
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  {item.value}
                </span>
              </li>
            ))}
          </AutoAnimate>
        </div>
      </div>
    </>
  )
}

export default App
