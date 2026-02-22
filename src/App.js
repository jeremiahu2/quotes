import React, { useState } from "react";
import "./App.css";

const quotes = [
  {
    text: "If the Jesus that you worship never disagrees with you, then you may be worshipping an idealized version of yourself.",
    author: "Unknown",
    theme: "Faith",
    authorType: "Philosopher",
    tone: "Reflective"
  },
  {
    text: "Be the man you would be proud to have your son become.",
    author: "Brigham Thomas Higgs",
    theme: "Character",
    authorType: "Modern Author",
    tone: "Inspirational"
  },
  {
    text: "He who thinks half-heartedly will not believe in God; but he who really thinks has to believe in God.",
    author: "Isaac Newton",
    theme: "Faith",
    authorType: "Philosopher",
    tone: "Wisdom"
  },
  {
    text: "Integrity is choosing the right not because God asks us to do so, but because our character demands it.",
    author: "Tad R. Callister",
    theme: "Character",
    authorType: "Religious",
    tone: "Wisdom"
  },
  {
    text: "Overcoming the world is not one defining moment in a lifetime, but a lifetime of moments that define an eternity.",
    author: "Neil L. Andersen",
    theme: "Faith",
    authorType: "Religious",
    tone: "Inspirational"
  },
  {
    text: "A man who is a master of patience is master of everything else.",
    author: "George Savile",
    theme: "Life",
    authorType: "Philosopher",
    tone: "Wisdom"
  },
  {
    text: "How we spend our day is, of course, how we spend our lives.",
    author: "Annie Dillard",
    theme: "Life",
    authorType: "Modern Author",
    tone: "Reflective"
  },
  {
    text: "Happiness is a direction and not a place.",
    author: "Sydney J. Harris",
    theme: "Life",
    authorType: "Modern Author",
    tone: "Reflective"
  },
  {
    text: "Preach the gospel at all times, and when necessary, use words.",
    author: "St. Francis of Assisi",
    theme: "Character",
    authorType: "Religious",
    tone: "Inspirational"
  }
];

const TAB_CONFIG = {
  theme: {
    categories: ["Faith", "Character", "Life"]
  },
  author: {
    categories: ["Religious", "Modern Author", "Philosopher"]
  },
  tone: {
    categories: ["Inspirational", "Reflective", "Wisdom"]
  }
};

export default function App() {
  const [tab, setTab] = useState("theme");
  const organize = () => {
    const key =
      tab === "theme"
        ? "theme"
        : tab === "author"
        ? "authorType"
        : "tone";
    const categories = TAB_CONFIG[tab].categories;
    const groups = {};
    categories.forEach((cat) => {
      groups[cat] = quotes
        .filter((q) => q[key] === cat)
        .slice(0, 3);
    });
    return groups;
  };

  const groupedQuotes = organize();

  return (
    <div className="container">
      <h1>Quotes</h1>
      <div className="tabs">
        <button onClick={() => setTab("theme")}>By Theme</button>
        <button onClick={() => setTab("author")}>By Author Type</button>
        <button onClick={() => setTab("tone")}>By Tone</button>
      </div>
      {Object.keys(groupedQuotes).map((group) => (
        <div key={group}>
          <h2>{group}</h2>
          <div className="cards">
            {groupedQuotes[group].map((q, i) => (
              <div key={i} className="card">
                <p>"{q.text}"</p>
                <span>- {q.author}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}