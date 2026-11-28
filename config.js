// Settings for the Harrison Ford Watchlist dashboard.
// Edit these, commit, and GitHub Pages will pick them up.

window.DASHBOARD_CONFIG = {
  // The ID from your Google Sheet link:
  // https://docs.google.com/spreadsheets/d/<THIS PART>/edit
  SHEET_ID: "1vztZA0Ey6N02cRIdgc0c4LPh_mDgJKNbm8_qVJWh9XQ",

  // Optional: the tab to read. Leave "" to use the first tab.
  SHEET_NAME: "",

  // Optional: a "Publish to web" CSV link (File > Share > Publish to web > CSV).
  // If set, it is used instead of SHEET_ID. Use this if the dashboard says it
  // can't load your sheet.
  SHEET_CSV_URL: "",

  // Optional: a free TMDB API key (v3 "API Key" or v4 "Read Access Token")
  // from https://www.themoviedb.org/settings/api. With it, the dashboard looks
  // up where each title is streaming right now. You can also paste the key into
  // the dashboard's Settings panel instead, which keeps it out of your repo.
  TMDB_KEY: "e30653c97a6944d07a5f23db2da35145",

  // Country for streaming availability (two-letter code).
  REGION: "US",
};
