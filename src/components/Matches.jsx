import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./design/Matches.module.css";

export const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await axios.get(
          "https://mpl-backend-5gc6.onrender.com/api/match/getmatches",
        );
        setMatches(response.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load the match schedule. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  // Safely format time whether backend sends "19:30", "19:30:00", or "7:30 PM"
  const formatTime = (timeStr) => {
    if (!timeStr) return "TBD";
    if (timeStr.toLowerCase().includes("m")) return timeStr; // Already AM/PM
    const parsed = new Date(`1970-01-01T${timeStr}`);
    if (isNaN(parsed.getTime())) return timeStr;
    return parsed.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Format date cleanly (e.g., "Fri, 12 Dec 2026")
  const formatDate = (dateStr) => {
    if (!dateStr) return "Date TBD";
    const parsed = new Date(dateStr);
    if (isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };

  // Check if match is today
  const isToday = (dateStr) => {
    if (!dateStr) return false;
    const today = new Date().toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
    const matchDay = new Date(dateStr).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
    return today === matchDay;
  };

  return (
    <section className={styles.matchPage}>
      <div className={styles.matchesContainer}>
        {/* Header Section */}
        <header className={styles.header}>
          <span className={styles.tournamentTag}>Official Fixture</span>
          <h1 className={styles.upcomingHeading}>Matches</h1>
        </header>

        {/* Loading State: Skeleton Cards */}
        {loading && (
          <div className={styles.matchList}>
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`${styles.matchCard} ${styles.skeletonCard}`}
              >
                <div className={styles.skeletonTop} />
                <div className={styles.skeletonBody}>
                  <div className={styles.skeletonCircle} />
                  <div className={styles.skeletonVs} />
                  <div className={styles.skeletonCircle} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className={styles.stateBox}>
            <p className={styles.errorText}>{error}</p>
            <button
              className={styles.retryBtn}
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && matches.length === 0 && (
          <div className={styles.stateBox}>
            <p className={styles.noMatches}>
              No upcoming matches scheduled yet.
            </p>
          </div>
        )}

        {/* Matches List */}
        {!loading && !error && matches.length > 0 && (
          <div className={styles.matchList}>
            {matches.map((match, index) => {
              const todayMatch = isToday(match.date);

              return (
                <article className={styles.matchCard} key={match._id || index}>
                  {/* Top Bar: Match Number, Date & Time Pill */}
                  <div className={styles.cardHeader}>
                    <span className={styles.matchNumber}>
                      Match #{index + 1}
                    </span>

                    <div className={styles.dateTimeGroup}>
                      {todayMatch && (
                        <span className={styles.todayBadge}>Today</span>
                      )}
                      <span className={styles.dateText}>
                        📅 {formatDate(match.date)}
                      </span>
                      <span className={styles.divider}>•</span>
                      <span className={styles.timeText}>
                        🕒 {formatTime(match.time)} IST
                      </span>
                    </div>
                  </div>

                  {/* Main Face-Off Row */}
                  <div className={styles.faceOff}>
                    {/* Team 1 */}
                    <div className={`${styles.team} ${styles.teamLeft}`}>
                      <div className={styles.logoWrapper}>
                        <img
                          src={match.team1?.logo}
                          alt={`${match.team1?.name} logo`}
                          className={styles.teamLogo}
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                      <h2 className={styles.teamName}>
                        {match.team1?.name || "Team A"}
                      </h2>
                    </div>

                    {/* Center VS Emblem */}
                    <div className={styles.vsWrapper}>
                      <span className={styles.vsBadge}>VS</span>
                    </div>

                    {/* Team 2 */}
                    <div className={`${styles.team} ${styles.teamRight}`}>
                      <div className={styles.logoWrapper}>
                        <img
                          src={match.team2?.logo}
                          alt={`${match.team2?.name} logo`}
                          className={styles.teamLogo}
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                      <h2 className={styles.teamName}>
                        {match.team2?.name || "Team B"}
                      </h2>
                    </div>
                  </div>

                  {/* Optional Venue Footer (Renders automatically if venue exists in DB) */}
                  {match.venue && (
                    <div className={styles.cardFooter}>
                      <span>📍 {match.venue}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
