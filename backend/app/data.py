"""Demonstration catalogue used by the agents.

The matches mirror the ones shown in the front-end (`app/plan/matches/page.tsx`).
Prices are indicative values in USD, chosen for the demo; they are not live data.
"""

from datetime import date

MATCHES = {
    "match1": {
        "home": "Morocco", "away": "Spain", "date": date(2024, 3, 15), "time": "20:00",
        "venue": "Stade Mohammed V", "city": "Casablanca", "stage": "Quarter Final",
        "ticket": {"minimum": 45, "standard": 80, "premium": 120},
    },
    "match2": {
        "home": "France", "away": "Portugal", "date": date(2024, 3, 16), "time": "18:00",
        "venue": "Stade Prince Moulay Abdellah", "city": "Rabat", "stage": "Quarter Final",
        "ticket": {"minimum": 50, "standard": 95, "premium": 150},
    },
    "match3": {
        "home": "Brazil", "away": "Argentina", "date": date(2024, 3, 18), "time": "20:00",
        "venue": "Grand Stade de Marrakech", "city": "Marrakech", "stage": "Semi Final",
        "ticket": {"minimum": 80, "standard": 160, "premium": 250},
    },
    "match4": {
        "home": "England", "away": "Germany", "date": date(2024, 3, 19), "time": "18:00",
        "venue": "Stade Mohammed V", "city": "Casablanca", "stage": "Semi Final",
        "ticket": {"minimum": 75, "standard": 130, "premium": 200},
    },
    "match5": {
        "home": "TBD", "away": "TBD", "date": date(2024, 3, 22), "time": "20:00",
        "venue": "Stade Mohammed V", "city": "Casablanca", "stage": "Final",
        "ticket": {"minimum": 150, "standard": 300, "premium": 500},
    },
}

# Hotels per city and comfort tier, price per room and per night.
HOTELS = {
    "Casablanca": {
        "minimum": ("Ibis Casablanca City Center", 45),
        "standard": ("Barceló Casablanca", 110),
        "premium": ("Four Seasons Casablanca", 320),
    },
    "Rabat": {
        "minimum": ("Ibis Rabat Agdal", 40),
        "standard": ("Golden Tulip Farah Rabat", 95),
        "premium": ("Sofitel Rabat Jardin des Roses", 260),
    },
    "Marrakech": {
        "minimum": ("Riad Dar Najat", 50),
        "standard": ("Riad Kniza", 140),
        "premium": ("La Mamounia", 450),
    },
}

# Restaurants per city: (name, price per person for a meal).
RESTAURANTS = {
    "Casablanca": [("Café Maure", 15), ("La Sqala", 25), ("Rick's Café", 40)],
    "Rabat": [("Dar Naji", 12), ("Le Dhow", 30), ("Dar Zaki", 25)],
    "Marrakech": [("Café des Épices", 12), ("Nomad", 25), ("Le Jardin", 30)],
}

# Activities per city: (name, price per person, duration in hours).
ACTIVITIES = {
    "Casablanca": [
        ("Visit the Hassan II Mosque", 13, 2),
        ("Walk in the Old Medina and the port", 0, 2),
        ("Stroll along the Corniche of Ain Diab", 0, 2),
        ("Explore the Habous district", 0, 2),
        ("Visit the Museum of Moroccan Judaism", 5, 1),
    ],
    "Rabat": [
        ("Visit the Kasbah of the Udayas", 0, 2),
        ("See the Hassan Tower and the Mausoleum of Mohammed V", 0, 2),
        ("Explore the Chellah necropolis", 7, 2),
        ("Visit the Mohammed VI Museum of Modern Art", 5, 2),
    ],
    "Marrakech": [
        ("Visit the Majorelle Garden", 15, 2),
        ("Explore the Bahia Palace", 7, 2),
        ("Evening at Jemaa el-Fnaa square", 0, 2),
        ("Shopping in the souks", 0, 3),
        ("Visit the Saadian Tombs", 7, 1),
    ],
}

# Intercity transport: (from, to) -> {mode: (price per person, duration in hours)}.
TRANSPORT = {
    frozenset({"Casablanca", "Rabat"}): {"train": (8, 1.0), "bus": (5, 1.5), "car rental": (35, 1.2)},
    frozenset({"Casablanca", "Marrakech"}): {"train": (14, 2.7), "bus": (10, 3.5), "car rental": (55, 3.0)},
    frozenset({"Rabat", "Marrakech"}): {"train": (20, 4.0), "bus": (14, 5.0), "car rental": (70, 4.0),
                                         "flight": (60, 1.0)},
}

# Flight to Morocco is not priced: travellers come from many countries.
DEFAULT_CITY = "Casablanca"

# Maximum spending per traveller and per day for each budget plan, excluding match tickets.
DAILY_LIMIT = {"minimum": 90, "standard": 180, "premium": 450, "": 180}

TRAVELLERS = {"single": 1, "couple": 2, "family": 4, "friends": 3, "": 1}

DURATION_DAYS = {"1-3": 3, "4-7": 5, "8-14": 8, "15+": 15, "": 4}
