import React from "react";
import "../style/concerts.css";
import { useNavigate } from "react-router-dom";

export default function ConcertsHome() {
  const navigete = useNavigate();

  const concertCards = [
    {
      id: "new-york",
      city: "New York",
      emoji: "🗽",
      artist: "Taylor Swift",
      date: "April 15, 2024",
      venue: "Madison Square Garden",
      price: "$150",
    },
    {
      id: "los-angeles",
      city: "Los Angeles",
      emoji: "🌴",
      artist: "Billie Eilish",
      date: "April 10, 2024",
      venue: "Crypto.com Arena",
      price: "$110",
    },
    {
      id: "chicago",
      city: "Chicago",
      emoji: "🏙️",
      artist: "Coldplay",
      date: "April 18, 2024",
      venue: "United Center",
      price: "$140",
    },
    {
      id: "miami",
      city: "Miami",
      emoji: "🌊",
      artist: "Bad Bunny",
      date: "April 25, 2024",
      venue: "American Airlines Arena",
      price: "$130",
    },
    {
      id: "london",
      city: "London",
      emoji: "🇬🇧",
      artist: "Harry Styles",
      date: "May 2, 2024",
      venue: "The O2 Arena",
      price: "$135",
    },
    {
      id: "paris",
      city: "Paris",
      emoji: "🗼",
      artist: "Ariana Grande",
      date: "May 10, 2024",
      venue: "AccorHotels Arena",
      price: "$145",
    },
    {
      id: "tokyo",
      city: "Tokyo",
      emoji: "🗾",
      artist: "The Weeknd",
      date: "May 22, 2024",
      venue: "Tokyo Dome",
      price: "$160",
    },
    {
      id: "sydney",
      city: "Sydney",
      emoji: "🦘",
      artist: "Dua Lipa",
      date: "June 5, 2024",
      venue: "Sydney Opera House",
      price: "$125",
    },
    {
      id: "dubai",
      city: "Dubai",
      emoji: "🏜️",
      artist: "The Chainsmokers",
      date: "June 15, 2024",
      venue: "Coca-Cola Arena",
      price: "$120",
    },
    {
      id: "berlin",
      city: "Berlin",
      emoji: "🍺",
      artist: "Olivia Rodrigo",
      date: "June 20, 2024",
      venue: "O2 World",
      price: "$138",
    },
    {
      id: "amsterdam",
      city: "Amsterdam",
      emoji: "🚲",
      artist: "J. Balvin",
      date: "June 28, 2024",
      venue: "Afas Live",
      price: "$115",
    },
    {
      id: "barcelona",
      city: "Barcelona",
      emoji: "⚽",
      artist: "Reggaeton Kings",
      date: "July 10, 2024",
      venue: "Palau Sant Jordi",
      price: "$110",
    },
  ];

  return (
    <div className="concerts-home">
      <h1 className="concerts-title">🎤 Concert Events</h1>
      <p className="concerts-subtitle">
        Discover amazing concerts in different cities
      </p>

      <div className="cards-container">
        {concertCards.map((card, index) => (
          <div key={index} className="concert-card">
            <div className="concert-image">{card.emoji}</div>
            <div className="concert-content">
              <h3 className="city-label">{card.city}</h3>
              <h4 className="artist-name">{card.artist}</h4>
              <div className="concert-details">
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-text">{card.date}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">{card.venue}</span>
                </div>
              </div>
              <div className="concert-footer">
                <span className="price">{card.price}</span>
                <button onClick={() => navigete(`/concerts/${card.id}`)} className="buy-btn">show details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
