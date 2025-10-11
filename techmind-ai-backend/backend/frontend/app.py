
import streamlit as st
import json
import math
import requests
import os

st.set_page_config(page_title="🎬 RUFILL - My C-Drama World", layout="wide")
DRAMAS_PER_PAGE = 6
BASE_IMAGE_URL = "https://image.tmdb.org/t/p/w300"


@st.cache_data
def load_data():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    json_path = os.path.abspath(os.path.join(base_dir, '../../curated_dramas.json'))
    with open(json_path, "r", encoding="utf-8") as f:
        return json.load(f)

curated = load_data()

st.title("🎬 RUFILL – My C-Drama World")
query = st.text_input("🔍 Search a drama...")

filtered = [d for d in curated if query.lower() in d["name"].lower()] if query else curated
total_pages = max(1, math.ceil(len(filtered) / DRAMAS_PER_PAGE))

if "page" not in st.session_state:
    st.session_state.page = 1

page = st.session_state.page
start = (page - 1) * DRAMAS_PER_PAGE
end = start + DRAMAS_PER_PAGE
page_data = filtered[start:end]

cols = st.columns(3)
for i, drama in enumerate(page_data):
    with cols[i % 3]:
        st.image(
            f"{BASE_IMAGE_URL}{drama.get('poster_path')}" if drama.get("poster_path") else "https://placehold.co/300x450",
            use_container_width=True
        )
        st.markdown(f"### {drama['name']}")
        st.caption(f"⭐ {drama.get('vote_average', 0)} | 📅 {drama.get('first_air_date', 'N/A')}")
        with st.expander("🎞️ Details & Episodes"):
            st.write(drama.get("overview", "No description available."))
            if drama.get("episodes"):
                for ep in drama["episodes"]:
                    st.markdown(f"- [S{ep['season']}E{ep['episode']} – {ep['name']}]({ep['link']})")

prev, num, nxt = st.columns([1,2,1])
with prev:
    if st.button("⬅ Prev") and page > 1:
        st.session_state.page -= 1
with num:
    st.write(f"Page {page}/{total_pages}")
with nxt:
    if st.button("Next ➡") and page < total_pages:
        st.session_state.page += 1

st.download_button("💾 Download dramas.json", data=json.dumps(curated, indent=2), file_name="dramas.json")
