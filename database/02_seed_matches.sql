-- Demonstration matches (same data as the front-end and backend/app/data.py).

INSERT INTO football_matches VALUES ('match1', 'Morocco', 'Spain',     DATE '2024-03-15', '20:00', 'Stade Mohammed V',             'Casablanca', 'Quarter Final', '$45 - $120');
INSERT INTO football_matches VALUES ('match2', 'France',  'Portugal',  DATE '2024-03-16', '18:00', 'Stade Prince Moulay Abdellah', 'Rabat',      'Quarter Final', '$50 - $150');
INSERT INTO football_matches VALUES ('match3', 'Brazil',  'Argentina', DATE '2024-03-18', '20:00', 'Grand Stade de Marrakech',     'Marrakech',  'Semi Final',    '$80 - $250');
INSERT INTO football_matches VALUES ('match4', 'England', 'Germany',   DATE '2024-03-19', '18:00', 'Stade Mohammed V',             'Casablanca', 'Semi Final',    '$75 - $200');
INSERT INTO football_matches VALUES ('match5', 'TBD',     'TBD',       DATE '2024-03-22', '20:00', 'Stade Mohammed V',             'Casablanca', 'Final',         '$150 - $500');
COMMIT;
