# CommentAnalyzer

A YouTube comment analyzer that uses AI to generate video content ideas. Paste a YouTube URL, and CommentAnalyzer fetches the most-liked audience comments, then uses Google Gemini to surface what viewers actually want to see next.

## How It Works

1. Paste a YouTube video URL
2. Choose whether it's your own video or a competitor's
3. CommentAnalyzer fetches and filters the top-liked comments (questions only)
4. Gemini AI analyzes the comments and returns 3–6 actionable video ideas

## Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, EJS templating
- **APIs:** YouTube Data API v3, Google Gemini AI

## Setup

### Prerequisites

- Node.js
- A [YouTube Data API v3](https://console.cloud.google.com/) key
- A [Google Gemini API](https://aistudio.google.com/) key

### Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
YOUTUBE_API_KEY=your_youtube_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
CommentAnalyzer/
├── server.js              # Express app and routes
├── main.js                # Analysis pipeline
├── modules/
│   ├── commentScraper.js  # YouTube API — fetches and filters comments
│   ├── aIConnect.js       # Gemini AI — generates video ideas
│   └── utilities.js       # JSON response cleaner
├── views/
│   └── index.ejs          # Frontend UI
└── public/
    └── style.css          # Styles
```

## Output Format

Each idea returned by the AI looks like:

```json
{
  "title": "Video title idea",
  "bullets": [
    "Key point 1",
    "Key point 2"
  ]
}
```

## Notes

- Comments are filtered to those with at least 20 characters that contain a question mark, then sorted by like count
- Up to 500 top-liked comments are sent to the AI for analysis
- Gemini model used: `gemini-2.0-flash`

## Version History
- Initial Commit. Functional Node.js application.
  - This project was not vibe coded.