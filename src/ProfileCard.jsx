import React, { useState, useEffect } from "react";
import "./ProfileCard.css";
import defaultAvatar from "./img/WIN_20260412_13_13_09_Pro.jpg";

function ProfileCard({
  name = "Don kings Ize-iyamu",
  bio = "Front-end developer passionate about creating beautiful and functional web applications. Love exploring new technologies and sharing knowledge with the community.",
  avatarUrl = defaultAvatar,
  socialLinks = [
    {
      network: "twitter",
      url: "https://twitter.com/donk4692",
      label: "Twitter",
    },
    { network: "github", url: "https://github.com/Donkings382", label: "GitHub" },
    {
      network: "linkedin",
      url: "https://linkedin.com/in/donkings-ize-iyamu-59b205372",
      label: "LinkedIn",
    },
  ],
  hobbies = ["Coding", "Reading", "Writing", "Painting", "Cooking"],
  dislikes = [
    "Bugs in production",
    "Slow internet",
    "Meetings without agenda",
    "Cold coffee",
    "Disturbances while coding",
    "disturbances while writing",
    "Unnecessary complexity",
  ],
  updateTimeInterval = 1000,
}) {
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, updateTimeInterval);

    return () => clearInterval(interval);
  }, [updateTimeInterval]);

  return (
    <article
      className="profile-card"
      data-testid="test-profile-card"
      role="article"
      aria-label="User profile card"
    >
      <div className="profile-card__content">
        {/* Avatar Section */}
        <figure className="profile-card__avatar-container">
          <img
            src={avatarUrl}
            alt={`Profile photo of ${name}`}
            className="profile-card__avatar"
            data-testid="test-user-avatar"
          />
        </figure>

        {/* Main Info Section */}
        <div className="profile-card__info">
          <header className="profile-card__header">
            <h2 className="profile-card__name" data-testid="test-user-name">
              {name}
            </h2>
          </header>

          <p className="profile-card__bio" data-testid="test-user-bio">
            {bio}
          </p>

          {/* Current Time */}
          <div
            className="profile-card__time"
            aria-live="polite"
            aria-label="Current time in milliseconds"
          >
            <span data-testid="test-user-time">{currentTime}</span>
            <span className="profile-card__time-label">milliseconds</span>
          </div>
        </div>
      </div>

      {/* Social Links Section */}
      <section className="profile-card__social" aria-label="Social media links">
        <h3 className="profile-card__section-title">Connect</h3>
        <ul
          className="profile-card__social-links"
          data-testid="test-user-social-links"
          role="list"
        >
          {socialLinks.map((link) => (
            <li key={link.network} className="profile-card__social-item">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-card__social-link"
                data-testid={`test-user-social-${link.network}`}
                aria-label={`Visit ${link.label} profile`}
              >
                <span className="profile-card__social-label">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Hobbies Section */}
      <section className="profile-card__hobbies" aria-label="User hobbies">
        <h3 className="profile-card__section-title">Hobbies</h3>
        <ul
          className="profile-card__list"
          data-testid="test-user-hobbies"
          role="list"
        >
          {hobbies.map((hobby, index) => (
            <li
              key={index}
              className="profile-card__list-item profile-card__hobby"
            >
              {hobby}
            </li>
          ))}
        </ul>
      </section>

      {/* Dislikes Section */}
      <section className="profile-card__dislikes" aria-label="User dislikes">
        <h3 className="profile-card__section-title">Dislikes</h3>
        <ul
          className="profile-card__list"
          data-testid="test-user-dislikes"
          role="list"
        >
          {dislikes.map((dislike, index) => (
            <li
              key={index}
              className="profile-card__list-item profile-card__dislike"
            >
              {dislike}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export default ProfileCard;
