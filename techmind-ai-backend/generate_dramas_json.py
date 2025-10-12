import requests
import json
import time
from pathlib import Path

API_KEY = "e96ff0acb4c2ce2a76fc6fa02654023b"
BASE_URL = "https://api.themoviedb.org/3"
IMAGE_BASE = "https://image.tmdb.org/t/p/w500"

must_have = [
"Love O2O", "Go Ahead", "When I Fly Towards You", "Falling Into Your Smile",
    "Hidden Love", "Forever and Ever", "Moonlight (月光变奏曲)", "Cute Programmer (程序员那么可爱)",
    "Moonlight Mystique", "You Are My Glory", "Put Your Head on My Shoulder",
    "A Love So Beautiful", "Skate Into Love", "My Huckleberry Friends", "With You",
    "A Little Thing Called First Love", "Ashes of Love", "Eternal Love", "The Untamed",
    "The King's Avatar", "The First Half of My Life", "Nirvana in Fire", "Nirvana in Fire 2",
    "The Disguiser", "Ode to Joy", "Ode to Joy 2", "Ode to Joy 3", "Nothing But Thirty",
    "The Bad Kids", "Reset", "The Knockout", "My Best Friend's Story", "A Lifelong Journey",
    "My Journey to You", "The Imperial Coroner", "The Legend of Anle", "The Blue Whisper",
    "Love in Between", "See You Again", "Le Coup de Foudre", "Go Go Squid!", "My True Friend",
    "Ten Years Late", "The Long Ballad", "The Love Equations", "My Girlfriend is an Alien",
    "I Hear You", "Miss Crow with Mr Lizard", "The Day of Becoming You", "Always Home",
    "A Date with the Future", "Be Passionately in Love", "The Promise of Growing Together",
    "The Way Home", "Sweet First Love", "My Little Happiness", "The Oath of Love",
    "Don't Disturb My Study", "My Calorie Boy", "The Best of You in My Mind",
    "The Love by Hypnotic", "Love Under the Full Moon", "The Best Thing", "Exclusive Fairytale",
    "Rush to the Dead Summer", "Go Go Squid 2: Dt. Appledog's Time", "My Roommate is a Detective",
    "Our Generation", "Love is Sweet", "Only for Love", "The Love You Give Me", "Unforgettable Love",
    "My Lover Friend", "Always Have, Always Will", "You Are My Destiny", "I Cannot Hug You",
    "My Amazing Boyfriend", "The Fox's Summer", "The Perfect Match", "Accidentally in Love",
    "Well-Intended Love", "I Won't Get Bullied", "Forever Love (百岁之好，一言为定)",
    "Love Between Fairy and Devil", "Fairyland Lovers", "Love Like the Galaxy", "Who Rules the World",
    "Perfect and Casual", "Everyone Loves Me", "Mr. Bad", "As Beautiful As You", "The Last Immortal",
    "Till The End Of The Moon", "Our Secret", "One & Only", "Lighter & Princess", "Love Scenery",
    "My Boss", "Sweet Teeth", "Amidst a Snowstorm of Love", "Gen Z", "She and Her Perfect Husband",
    "You Are My Secret", "Lucky's First Love", "Memory Of Encaustic Tile", "Reborn", "Shadow of Love",
    "The Romance of Tiger and Rose", "White Moonlight Introduction Playbook",
    "Love under the Moonlight", "The Love of Hypnotist", "My Girlfriend is an Alien 2",
    "Please feel at ease Mr. Ling", "Dating in the Kitchen", "Love's Ambition"
]

BASE_DIR = Path(__file__).resolve().parent
OUTPUT_FILE = BASE_DIR / "curated_dramas.json"

def fetch_by_name(name):
    try:
        res = requests.get(f"{BASE_URL}/search/tv", params={
            "api_key": API_KEY,
            "query": name,
            "language": "en-US"
        }, timeout=10).json()
        results = [r for r in res.get("results", []) if "CN" in r.get("origin_country", [])]
        return results[0] if results else None
    except Exception as e:
        print(f"Error fetching {name}: {e}")
        return None

def fetch_episodes(tv_id):
    episodes_list = []
    try:
        res = requests.get(f"{BASE_URL}/tv/{tv_id}", params={"api_key": API_KEY, "language": "en-US"}, timeout=10).json()
        for season in res.get("seasons", []):
            s_num = season.get("season_number")
            if s_num == 0:  # Skip specials
                continue
            eps = requests.get(f"{BASE_URL}/tv/{tv_id}/season/{s_num}", params={"api_key": API_KEY, "language": "en-US"}, timeout=10).json().get("episodes", [])
            for ep in eps:
                episodes_list.append({
                    "season": s_num,
                    "episode": ep.get("episode_number"),
                    "name": ep.get("name"),
                    "link": f"https://www.themoviedb.org/tv/{tv_id}/season/{s_num}/episode/{ep.get('episode_number')}"
                })
    except Exception as e:
        print(f"Error fetching episodes for TV ID {tv_id}: {e}")
    return episodes_list

def fetch_genres(tv_id):
    try:
        res = requests.get(f"{BASE_URL}/tv/{tv_id}", params={"api_key": API_KEY, "language": "en-US"}, timeout=10).json()
        return [g["name"] for g in res.get("genres", [])]
    except:
        return []

curated_dramas = []

for i, name in enumerate(must_have, 1):
    print(f"Fetching {i}/{len(must_have)}: {name}")
    drama = fetch_by_name(name)
    if drama:
        drama_data = {
            "name": drama.get("name"),
            "year": int(drama.get("first_air_date","0000")[:4]) if drama.get("first_air_date") else None,
            "genre": fetch_genres(drama["id"]),
            "image": IMAGE_BASE + drama["poster_path"] if drama.get("poster_path") else None,
            "episodes": fetch_episodes(drama["id"])
        }
        curated_dramas.append(drama_data)
    else:
        curated_dramas.append({
            "name": name,
            "year": None,
            "genre": [],
            "image": None,
            "episodes": []
        })
    time.sleep(0.25)  # Avoid hitting TMDb rate limits

# Save JSON
with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(curated_dramas, f, ensure_ascii=False, indent=4)

print("✅ curated_dramas.json created successfully!")
