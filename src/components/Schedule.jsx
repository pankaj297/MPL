import React, { useEffect, useMemo, useState } from "react";
import styles from "./design/Schedule.module.css";

const GROUPS = {
  A: {
    name: "Group A",
    subtitle: "4 Teams • 5 Games Each",
    teams: [
      { code: "A1", name: "Malkheda Sunrisers", logo: "./images/logo07.jpg" },
      { code: "A2", name: "Vishwanath Warriors", logo: "./images/logo2.jpeg" },
      { code: "A3", name: "Dipak Warriors", logo: "./images/logo3.jpg" },
      { code: "A4", name: "KB Kings", logo: "./images/logo6.jpeg" },
    ],
  },
  B: {
    name: "Group B",
    subtitle: "4 Teams • 5 Games Each",
    teams: [
      { code: "B1", name: "Jijau Fighter", logo: "./images/logoJijau.jpeg" },
      { code: "B2", name: "Mata Nagar", logo: "./images/logo8.jpeg" },
      { code: "B3", name: "Ram Rajya Pratishthan", logo: "./images/logo4.png" },
      { code: "B4", name: "Jagan Suparstaikar", logo: "./images/logo08.jpg" },
    ],
  },
};

const ALL_TEAMS = [
  ...GROUPS.A.teams.map((t) => ({ ...t, group: "Group A" })),
  ...GROUPS.B.teams.map((t) => ({ ...t, group: "Group B" })),
];

const INITIAL_MATCHES = [
  // ================= DAY 1 — ROUND 1 (06/01/2026) =================
  {
    id: 1,
    stage: "Group B",
    round: "Round 1",
    day: 1,
    date: "06/01/2026",
    teamA: {
      code: "B1",
      name: "Jijau Fighter",
      logo: "./images/logoJijau.jpeg",
    },
    teamB: { code: "B2", name: "Mata Nagar", logo: "./images/logo8.jpeg" },
  },
  {
    id: 2,
    stage: "Group A",
    round: "Round 1",
    day: 1,
    date: "06/01/2026",
    teamA: {
      code: "A1",
      name: "Malkheda Sunrisers",
      logo: "./images/logo07.jpg",
    },
    teamB: { code: "A4", name: "KB Kings", logo: "./images/logo6.jpeg" },
  },
  {
    id: 3,
    stage: "Group B",
    round: "Round 1",
    day: 1,
    date: "06/01/2026",
    teamA: {
      code: "B3",
      name: "Ram Rajya Pratishthan",
      logo: "./images/logo4.png",
    },
    teamB: {
      code: "B4",
      name: "Jagan Suparstaikar",
      logo: "./images/logo08.jpg",
    },
  },
  {
    id: 4,
    stage: "Group A",
    round: "Round 1",
    day: 1,
    date: "06/01/2026",
    teamA: {
      code: "A2",
      name: "Vishwanath Warriors",
      logo: "./images/logo2.jpeg",
    },
    teamB: { code: "A3", name: "Dipak Warriors", logo: "./images/logo3.jpg" },
  },

  // ================= DAY 2 — ROUND 2 (07/01/2026) =================
  {
    id: 5,
    stage: "Group A",
    round: "Round 2",
    day: 2,
    date: "07/01/2026",
    teamA: {
      code: "A1",
      name: "Malkheda Sunrisers",
      logo: "./images/logo07.jpg",
    },
    teamB: {
      code: "A2",
      name: "Vishwanath Warriors",
      logo: "./images/logo2.jpeg",
    },
  },
  {
    id: 6,
    stage: "Group B",
    round: "Round 2",
    day: 2,
    date: "07/01/2026",
    teamA: {
      code: "B1",
      name: "Jijau Fighter",
      logo: "./images/logoJijau.jpeg",
    },
    teamB: {
      code: "B3",
      name: "Ram Rajya Pratishthan",
      logo: "./images/logo4.png",
    },
  },
  {
    id: 7,
    stage: "Group A",
    round: "Round 2",
    day: 2,
    date: "07/01/2026",
    teamA: { code: "A3", name: "Dipak Warriors", logo: "./images/logo3.jpg" },
    teamB: { code: "A4", name: "KB Kings", logo: "./images/logo6.jpeg" },
  },
  {
    id: 8,
    stage: "Group B",
    round: "Round 2",
    day: 2,
    date: "07/01/2026",
    teamA: { code: "B2", name: "Mata Nagar", logo: "./images/logo8.jpeg" },
    teamB: {
      code: "B4",
      name: "Jagan Suparstaikar",
      logo: "./images/logo08.jpg",
    },
  },

  // ================= DAY 3 — ROUND 3 (08/01/2026) =================
  {
    id: 9,
    stage: "Group A",
    round: "Round 3",
    day: 3,
    date: "08/01/2026",
    teamA: {
      code: "A1",
      name: "Malkheda Sunrisers",
      logo: "./images/logo07.jpg",
    },
    teamB: { code: "A3", name: "Dipak Warriors", logo: "./images/logo3.jpg" },
  },
  {
    id: 10,
    stage: "Group B",
    round: "Round 3",
    day: 3,
    date: "08/01/2026",
    teamA: {
      code: "B1",
      name: "Jijau Fighter",
      logo: "./images/logoJijau.jpeg",
    },
    teamB: {
      code: "B4",
      name: "Jagan Suparstaikar",
      logo: "./images/logo08.jpg",
    },
  },
  {
    id: 11,
    stage: "Group A",
    round: "Round 3",
    day: 3,
    date: "08/01/2026",
    teamA: {
      code: "A2",
      name: "Vishwanath Warriors",
      logo: "./images/logo2.jpeg",
    },
    teamB: { code: "A4", name: "KB Kings", logo: "./images/logo6.jpeg" },
  },
  {
    id: 12,
    stage: "Group B",
    round: "Round 3",
    day: 3,
    date: "08/01/2026",
    teamA: { code: "B2", name: "Mata Nagar", logo: "./images/logo8.jpeg" },
    teamB: {
      code: "B3",
      name: "Ram Rajya Pratishthan",
      logo: "./images/logo4.png",
    },
  },

  // ================= DAY 4 — ROUND 4: CROSS GROUP (09/01/2026) =================
  {
    id: 13,
    stage: "Cross Group",
    round: "Round 4",
    day: 4,
    date: "09/01/2026",
    teamA: {
      code: "A1",
      name: "Malkheda Sunrisers",
      logo: "./images/logo07.jpg",
    },
    teamB: {
      code: "B1",
      name: "Jijau Fighter",
      logo: "./images/logoJijau.jpeg",
    },
  },
  {
    id: 14,
    stage: "Cross Group",
    round: "Round 4",
    day: 4,
    date: "09/01/2026",
    teamA: {
      code: "A2",
      name: "Vishwanath Warriors",
      logo: "./images/logo2.jpeg",
    },
    teamB: { code: "B2", name: "Mata Nagar", logo: "./images/logo8.jpeg" },
  },
  {
    id: 15,
    stage: "Cross Group",
    round: "Round 4",
    day: 4,
    date: "09/01/2026",
    teamA: { code: "A3", name: "Dipak Warriors", logo: "./images/logo3.jpg" },
    teamB: {
      code: "B3",
      name: "Ram Rajya Pratishthan",
      logo: "./images/logo4.png",
    },
  },
  {
    id: 16,
    stage: "Cross Group",
    round: "Round 4",
    day: 4,
    date: "09/01/2026",
    teamA: { code: "A4", name: "KB Kings", logo: "./images/logo6.jpeg" },
    teamB: {
      code: "B4",
      name: "Jagan Suparstaikar",
      logo: "./images/logo08.jpg",
    },
  },

  // ================= DAY 5 — ROUND 5: CROSS GROUP (10/01/2026) =================
  {
    id: 17,
    stage: "Cross Group",
    round: "Round 5",
    day: 5,
    date: "10/01/2026",
    teamA: {
      code: "A1",
      name: "Malkheda Sunrisers",
      logo: "./images/logo07.jpg",
    },
    teamB: { code: "B2", name: "Mata Nagar", logo: "./images/logo8.jpeg" },
  },
  {
    id: 18,
    stage: "Cross Group",
    round: "Round 5",
    day: 5,
    date: "10/01/2026",
    teamA: {
      code: "A2",
      name: "Vishwanath Warriors",
      logo: "./images/logo2.jpeg",
    },
    teamB: {
      code: "B4",
      name: "Jagan Suparstaikar",
      logo: "./images/logo08.jpg",
    },
  },
  {
    id: 19,
    stage: "Cross Group",
    round: "Round 5",
    day: 5,
    date: "10/01/2026",
    teamA: { code: "A3", name: "Dipak Warriors", logo: "./images/logo3.jpg" },
    teamB: {
      code: "B1",
      name: "Jijau Fighter",
      logo: "./images/logoJijau.jpeg",
    },
  },
  {
    id: 20,
    stage: "Cross Group",
    round: "Round 5",
    day: 5,
    date: "10/01/2026",
    teamA: { code: "A4", name: "KB Kings", logo: "./images/logo6.jpeg" },
    teamB: {
      code: "B3",
      name: "Ram Rajya Pratishthan",
      logo: "./images/logo4.png",
    },
  },

  // ================= DAY 6 — KNOCKOUTS (11/01/2026) =================
  {
    id: 21,
    stage: "Knockouts",
    label: "Semi-Final 1",
    round: "Knockout",
    day: 6,
    date: "11/01/2026",
    teamA: { code: "Q1", name: "Team 1", logo: "./images/logo1.png" },
    teamB: { code: "Q3", name: "Team 3", logo: "./images/logo1.png" },
  },
  {
    id: 22,
    stage: "Knockouts",
    label: "Semi-Final 2",
    round: "Knockout",
    day: 6,
    date: "11/01/2026",
    teamA: { code: "Q2", name: "Team 2", logo: "./images/logo1.png" },
    teamB: { code: "Q4", name: "Team 4", logo: "./images/logo1.png" },
  },
  {
    id: 23,
    stage: "Knockouts",
    label: "Third Price Match",
    round: "Knockout",
    day: 6,
    date: "11/01/2026",
    teamA: {
      code: "3rd Price",
      name: "Semi-Final 1 Loser",
      logo: "./images/logo1.png",
    },
    teamB: {
      code: "3rd Price",
      name: "Semi-Final 2 Loser",
      logo: "./images/logo1.png",
    },
  },
  {
    id: 24,
    stage: "Knockouts",
    label: "Grand Final",
    round: "Final",
    day: 6,
    date: "11/01/2026",
    teamA: {
      code: "FIN",
      name: "Semi-Final 1 Winner",
      logo: "./images/logo1.png",
    },
    teamB: {
      code: "FIN",
      name: "Semi-Final 2 Winner",
      logo: "./images/logo1.png",
    },
  },
];

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const TeamAvatar = ({ name, logo, size = "md" }) => {
  const [imgError, setImgError] = useState(false);

  if (!logo || imgError) {
    return (
      <span
        className={`${styles.fallbackAvatar} ${
          size === "sm" ? styles.fallbackSm : ""
        }`}
        aria-hidden="true"
      >
        {getInitials(name)}
      </span>
    );
  }

  return (
    <img
      src={logo}
      alt={`${name} logo`}
      className={`${styles.teamLogo} ${size === "sm" ? styles.logoSm : ""}`}
      onError={() => setImgError(true)}
    />
  );
};

export const Schedule = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [printMode, setPrintMode] = useState("all"); // "all" | "team"

  // Close modal with Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedTeam(null);
      }
    };
    if (selectedTeam) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedTeam]);

  // Reset printMode back to "all" after print dialog closes
  useEffect(() => {
    const handleAfterPrint = () => setPrintMode("all");
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  const matchCounts = useMemo(() => {
    const counts = {};
    ALL_TEAMS.forEach((t) => {
      counts[t.name] = 0;
    });
    INITIAL_MATCHES.filter((m) => m.stage !== "Knockouts").forEach((m) => {
      if (counts[m.teamA.name] !== undefined) counts[m.teamA.name] += 1;
      if (counts[m.teamB.name] !== undefined) counts[m.teamB.name] += 1;
    });
    return counts;
  }, []);

  const selectedTeamMatches = useMemo(() => {
    if (!selectedTeam) return [];
    return INITIAL_MATCHES.filter(
      (m) =>
        m.teamA.name.toLowerCase() === selectedTeam.name.toLowerCase() ||
        m.teamB.name.toLowerCase() === selectedTeam.name.toLowerCase(),
    );
  }, [selectedTeam]);

  const filteredMatches = useMemo(() => {
    if (activeFilter === "All") return INITIAL_MATCHES;
    return INITIAL_MATCHES.filter((m) => m.stage === activeFilter);
  }, [activeFilter]);

  const handleOpenTeamSchedule = (teamObj) => {
    const matchedMeta = ALL_TEAMS.find(
      (t) => t.name.toLowerCase() === teamObj.name.toLowerCase(),
    );
    setSelectedTeam({
      code: matchedMeta?.code || teamObj.code || "",
      name: teamObj.name,
      logo: matchedMeta?.logo || teamObj.logo || "./images/logo1.png",
      group: matchedMeta?.group || "Tournament",
    });
  };

  const handlePrintAll = () => {
    setPrintMode("all");
    setTimeout(() => window.print(), 40);
  };

  const handlePrintSelectedTeam = () => {
    if (!selectedTeam) return;
    setPrintMode("team");
    setTimeout(() => window.print(), 40);
  };

  return (
    <div
      className={`${styles.schedulePage} ${
        printMode === "team" && selectedTeam ? styles.printingTeamOnly : ""
      }`}
    >
      <div className={styles.scheduleContainer}>
        {/* Header Row */}
        <div className={styles.headerRow}>
          <div>
            <span className={styles.kicker}>
              2 Groups • 5 Games Per Team • Click Any Team for Schedule
            </span>
            <h1 className={styles.heading}>MPL Official Match Schedule</h1>
          </div>

          <button
            type="button"
            onClick={handlePrintAll}
            className={styles.printButton}
          >
            Print Full Schedule
          </button>
        </div>

        {/* Group A & Group B Cards */}
        <section className={styles.groupsGrid} aria-label="Tournament Groups">
          {Object.entries(GROUPS).map(([key, group]) => (
            <div key={key} className={styles.groupCard}>
              <div className={styles.groupCardHeader}>
                <h2 className={styles.groupCardTitle}>{group.name}</h2>
                <span className={styles.groupCardMeta}>{group.subtitle}</span>
              </div>

              <div className={styles.groupTeamRows}>
                {group.teams.map((team) => (
                  <button
                    key={team.name}
                    type="button"
                    onClick={() =>
                      handleOpenTeamSchedule({ ...team, group: group.name })
                    }
                    className={styles.groupTeamBtn}
                    title={`View ${team.name} match schedule`}
                  >
                    <div className={styles.groupTeamLeft}>
                      <span className={styles.seedBadge}>{team.code}</span>
                      <TeamAvatar name={team.name} logo={team.logo} size="sm" />
                      <span className={styles.groupTeamName}>{team.name}</span>
                    </div>
                    <span className={styles.gamesPill}>
                      {matchCounts[team.name] || 5} Games →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Filter Tabs */}
        <div
          className={styles.filterBar}
          role="tablist"
          aria-label="Filter matches"
        >
          {["All", "Group A", "Group B", "Cross Group", "Knockouts"].map(
            (tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab}
                onClick={() => setActiveFilter(tab)}
                className={`${styles.filterTab} ${
                  activeFilter === tab ? styles.filterTabActive : ""
                }`}
              >
                {tab}
              </button>
            ),
          )}
        </div>

        {/* Screen Layout: Responsive Match Cards */}
        <div className={styles.matchesGrid}>
          {filteredMatches.map((match) => {
            const isGroupA = match.stage === "Group A";
            const isGroupB = match.stage === "Group B";
            const isCross = match.stage === "Cross Group";

            return (
              <article key={match.id} className={styles.matchCard}>
                <div className={styles.matchInfoTop}>
                  <div className={styles.badgeGroup}>
                    <span
                      className={`${styles.stageBadge} ${
                        isGroupA
                          ? styles.badgeGroupA
                          : isGroupB
                            ? styles.badgeGroupB
                            : isCross
                              ? styles.badgeCross
                              : styles.badgeKnockout
                      }`}
                    >
                      {match.label || match.stage}
                    </span>
                    <span className={styles.dayBadge}>
                      Day {match.day} • {match.round}
                    </span>
                  </div>
                  <span className={styles.matchNumber}>#{match.id}</span>
                </div>

                <div className={styles.teamsRow}>
                  <button
                    type="button"
                    onClick={() => handleOpenTeamSchedule(match.teamA)}
                    className={styles.teamClickArea}
                    title={`View ${match.teamA.name} schedule`}
                  >
                    <TeamAvatar
                      name={match.teamA.name}
                      logo={match.teamA.logo}
                    />
                    <span className={styles.teamName}>
                      {match.teamA.code ? `${match.teamA.code} · ` : ""}
                      {match.teamA.name}
                    </span>
                  </button>

                  <div className={styles.vsWrapper}>
                    <span className={styles.vs}>VS</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenTeamSchedule(match.teamB)}
                    className={styles.teamClickArea}
                    title={`View ${match.teamB.name} schedule`}
                  >
                    <TeamAvatar
                      name={match.teamB.name}
                      logo={match.teamB.logo}
                    />
                    <span className={styles.teamName}>
                      {match.teamB.code ? `${match.teamB.code} · ` : ""}
                      {match.teamB.name}
                    </span>
                  </button>
                </div>

                <div className={styles.dateRow}>
                  <span className={styles.dateLabel}>Date</span>
                  <span className={styles.dateValue}>{match.date}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* ================= INDIVIDUAL TEAM SCHEDULE MODAL ================= */}
        {selectedTeam && (
          <div
            className={styles.modalBackdrop}
            onClick={() => setSelectedTeam(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="teamModalTitle"
          >
            <div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div className={styles.modalTeamIdentity}>
                  <TeamAvatar
                    name={selectedTeam.name}
                    logo={selectedTeam.logo}
                  />
                  <div>
                    <span className={styles.modalGroupBadge}>
                      {selectedTeam.code ? `${selectedTeam.code} • ` : ""}
                      {selectedTeam.group} • {selectedTeamMatches.length}{" "}
                      Matches
                    </span>
                    <h2 id="teamModalTitle" className={styles.modalTitle}>
                      {selectedTeam.name}
                    </h2>
                  </div>
                </div>

                <div className={styles.modalActions}>
                  <button
                    type="button"
                    onClick={handlePrintSelectedTeam}
                    className={styles.teamPrintBtn}
                  >
                    Print Team Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTeam(null)}
                    className={styles.closeModalBtn}
                    aria-label="Close team schedule"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className={styles.teamMatchesList}>
                {selectedTeamMatches.map((m, idx) => {
                  const isTeamA =
                    m.teamA.name.toLowerCase() ===
                    selectedTeam.name.toLowerCase();
                  const opponent = isTeamA ? m.teamB : m.teamA;

                  return (
                    <div key={m.id} className={styles.teamMatchItem}>
                      <div className={styles.teamMatchMeta}>
                        <span className={styles.teamMatchIndex}>
                          Game {idx + 1} (Match #{m.id})
                        </span>
                        <span className={styles.teamMatchStage}>
                          {m.label || m.stage} • Day {m.day} ({m.round}) •{" "}
                          {m.date}
                        </span>
                      </div>

                      <div className={styles.teamMatchVsRow}>
                        <span className={styles.currentTeamHighlight}>
                          {selectedTeam.code ? `${selectedTeam.code} · ` : ""}
                          {selectedTeam.name}
                        </span>
                        <span className={styles.miniVs}>VS</span>
                        <button
                          type="button"
                          onClick={() => handleOpenTeamSchedule(opponent)}
                          className={styles.opponentLink}
                        >
                          <TeamAvatar
                            name={opponent.name}
                            logo={opponent.logo}
                            size="sm"
                          />
                          <span>
                            {opponent.code ? `${opponent.code} · ` : ""}
                            {opponent.name}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= PRINT / PDF: FULL TOURNAMENT SHEET ================= */}
        <div className={styles.printSheet}>
          <div className={styles.printBanner}>
            <h2>MPL TOURNAMENT FIXTURE SCHEDULE</h2>
            <p>
              Group A &amp; Group B • 3 Group Rounds + 2 Cross-Group Rounds +
              Knockouts
            </p>
          </div>

          <div className={styles.printGroupsGrid}>
            <div className={styles.printGroupCard}>
              <h3>Group A (5 Games Each)</h3>
              <ul>
                {GROUPS.A.teams.map((t) => (
                  <li key={t.name}>
                    <strong>{t.code}</strong> - {t.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.printGroupCard}>
              <h3>Group B (5 Games Each)</h3>
              <ul>
                {GROUPS.B.teams.map((t) => (
                  <li key={t.name}>
                    <strong>{t.code}</strong> - {t.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <table className={styles.printTable}>
            <thead>
              <tr>
                <th>#</th>
                <th>Stage</th>
                <th>Day</th>
                <th>Date</th>
                <th>Team A</th>
                <th></th>
                <th>Team B</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_MATCHES.map((match) => (
                <tr key={match.id}>
                  <td>{match.id}</td>
                  <td>{match.label || match.stage}</td>
                  <td>Day {match.day}</td>
                  <td>{match.date}</td>
                  <td>
                    {match.teamA.code ? `${match.teamA.code} - ` : ""}
                    {match.teamA.name}
                  </td>
                  <td className={styles.printVs}>vs</td>
                  <td>
                    {match.teamB.code ? `${match.teamB.code} - ` : ""}
                    {match.teamB.name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= PRINT / PDF: SINGLE TEAM SHEET ================= */}
        {selectedTeam && (
          <div className={styles.teamPrintSheet}>
            <div className={styles.printBanner}>
              <h2>
                {selectedTeam.code ? `${selectedTeam.code} - ` : ""}
                {selectedTeam.name.toUpperCase()} — MATCH SCHEDULE
              </h2>
              <p>
                {selectedTeam.group} • {selectedTeamMatches.length} Scheduled
                Matches
              </p>
            </div>

            <table className={styles.printTable}>
              <thead>
                <tr>
                  <th>Game</th>
                  <th>Match #</th>
                  <th>Stage</th>
                  <th>Day</th>
                  <th>Date</th>
                  <th>Fixture</th>
                </tr>
              </thead>
              <tbody>
                {selectedTeamMatches.map((m, idx) => (
                  <tr key={m.id}>
                    <td>{idx + 1}</td>
                    <td>#{m.id}</td>
                    <td>{m.label || m.stage}</td>
                    <td>Day {m.day}</td>
                    <td>{m.date}</td>
                    <td>
                      {m.teamA.code ? `${m.teamA.code} - ` : ""}
                      {m.teamA.name} <strong>vs</strong>{" "}
                      {m.teamB.code ? `${m.teamB.code} - ` : ""}
                      {m.teamB.name}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
