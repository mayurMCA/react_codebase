import React from "react";
import "../style/trending.css";

export default function Trending() {
  const trendingShows = [
    {
      id: 1,
      emoji: "🎤",
      artist: "Taylor Swift",
      location: "New York",
      date: "15 April 2024",
      price: "$150",
    },
    {
      id: 2,
      emoji: "🔥",
      artist: "The Weeknd",
      location: "Tokyo",
      date: "22 May 2024",
      price: "$180",
    },
    {
      id: 3,
      emoji: "🎸",
      artist: "Coldplay",
      location: "Chicago",
      date: "18 April 2024",
      price: "$140",
    },
    {
      id: 4,
      emoji: "🌟",
      artist: "Dua Lipa",
      location: "Sydney",
      date: "5 June 2024",
      price: "$125",
    },
  ];

  return (
    <div className="trending-page">
      {/* Header */}
      <div className="trending-header">
        <h1>🔥 Trending Concerts</h1>

        <p>
          Discover the most popular live music events around the world
        </p>
      </div>

      {/* Cards */}
      <div className="trending-container">
        {trendingShows.map((show) => (
          <div className="trending-card" key={show.id}>
            <div className="trending-image">
              {show.emoji}
            </div>

            <div className="trending-content">
              <h2>{show.artist}</h2>

              <div className="trending-details">
                <p>📍 {show.location}</p>

                <p>📅 {show.date}</p>
              </div>

              <div className="trending-footer">
                <span>{show.price}</span>

                <button className="book-btn">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}