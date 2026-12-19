# Smart Search

Save short documents and find the three most relevant matches, with optional AI answers grounded in those matches.

- Add notes, browse newest first and confirm deletions inline.
- See matched words highlighted alongside rank and score.
- Try five sample notes with one seed command.
- Use keyword search even without an AI key.

| Layer | Tools |
| --- | --- |
| Dashboard | React, Vite, Tailwind CSS, Axios, Lucide |
| API | Node.js, Express 5, dotenv, CORS, Morgan |
| Storage | MongoDB and Mongoose |
| Optional answers | Google Gemini via @google/genai |

## Quick start

Use Node.js 18+ with npm (tested on Node 24) and a running local MongoDB or an Atlas connection string. The commands below use PowerShell.

If you're cloning a published copy, replace the placeholder with its repository URL. Skip this command if you already have the project.

```powershell
git clone <repository-url> smart-search
```

From the smart-search folder, open two terminals. In the first, prepare the API.

```powershell
cd server
npm install
Copy-Item .env.example .env
```

For Atlas, set MONGO_URI in server/.env before continuing. The default uses local MongoDB.

```powershell
npm test
npm run seed
npm run dev
```

In the second terminal, start the dashboard.

```powershell
cd client
npm install
Copy-Item .env.example .env
npm run dev
```

Open [localhost:5173](http://localhost:5173) and search for **HTTP API**. Try **React components** next. Running the seed again skips identical samples.

For a production build, run `npm run build` in client. To preview it, set CLIENT_URL to http://localhost:4173, restart the API and run `npm run preview` in client. The API also supports `npm start` without automatic reloads.

## Configuration

| File | Variable | Purpose |
| --- | --- | --- |
| server/.env | PORT | API port, default 5000 |
| server/.env | MONGO_URI | MongoDB database connection string |
| server/.env | CLIENT_URL | Allowed browser origin, default http://localhost:5173 |
| server/.env | GEMINI_API_KEY | Optional secret used exclusively by the API |
| server/.env | GEMINI_MODEL | Gemini model ID, initially gemini-2.5-flash |
| client/.env | VITE_API_URL | API base URL including /api |

### Ask AI

Set the key and an available model in server/.env, restart the server and switch on **Ask AI** before searching. Only searches with matches send the question and up to three document titles and bodies to Google. Avoid sending sensitive notes. Source chips identify the documents supplied to the model. If the key is missing or the call fails, the ranked results stay available.

## How ranking works

Lowercase the query, split at anything except letters and numbers, then discard duplicates. Ignore common words like “the” and “is” unless that removes every word. Match whole words so “art” skips “party”.

For **What is React state?**, the remaining words are **react** and **state**. A note titled **React basics** with the body **React uses state.** earns two body points and one title point. Its score is **3**. Repetition inside a field adds nothing. Title-only matches count. Drop zero scores, sort by highest score then newest date, and show three at most. Each snippet shows about 150 characters around the first body match.

## API reference

Use http://localhost:5000 as the origin and application/json for request bodies. Examples show one note in an otherwise empty library.

| Method | Path | Success |
| --- | --- | --- |
| GET | /api/health | 200, service status |
| POST | /api/documents | 201, saved note |
| GET | /api/documents?q=react | 200, newest first, optional literal substring filter |
| POST | /api/search | 200, ranked matches and optional answer |
| DELETE | /api/documents/:id | 200, deletion confirmation |

**GET /api/health**

```json
{"status":"ok"}
```

**POST /api/documents** accepts a trimmed title of 3–150 characters and content of 10–10,000 characters.

```json
{"title":"React basics","content":"React uses state."}
```

Response

```json
{"success":true,"data":{"_id":"650000000000000000000001","title":"React basics","content":"React uses state.","createdAt":"2026-01-01T00:00:00.000Z"}}
```

**GET /api/documents?q=react** checks both title and content. Omit q for all notes.

```json
{"success":true,"data":[{"_id":"650000000000000000000001","title":"React basics","content":"React uses state.","createdAt":"2026-01-01T00:00:00.000Z"}]}
```

**POST /api/search** accepts a nonempty query. The optional useAI flag defaults to false.

```json
{"query":"What is React state?","useAI":false}
```

Response

```json
{"success":true,"data":{"results":[{"_id":"650000000000000000000001","title":"React basics","content":"React uses state.","createdAt":"2026-01-01T00:00:00.000Z","score":3,"matchedWords":["react","state"],"snippet":"React uses state."}]}}
```

With AI enabled, data can also contain answer and sources, or aiError. An unmatched query returns an empty results array and the message “No relevant documents found for your query.”

**DELETE /api/documents/650000000000000000000001**

```json
{"success":true,"data":{"message":"Document deleted"}}
```

Invalid fields, malformed JSON and invalid IDs return 400. A valid ID missing from the collection returns 404 with `{"success":false,"message":"Document not found"}`.

## Project guide

```text
smart-search/
├── client/src/
│   ├── App.jsx         Shared state and actions
│   ├── api/            Axios requests
│   ├── components/     Form, library, results and feedback
│   ├── hooks/          Reusable debounce helper
│   └── index.css       Tailwind styles
└── server/src/
    ├── server.js       Connect and listen
    ├── app.js          Express middleware and route setup
    ├── config/         MongoDB connection
    ├── models/         Document schema
    ├── routes/         HTTP endpoints
    ├── controllers/    Request and response handling
    ├── middleware/     Input validation and error responses
    ├── services/       Ranking, unit tests and optional Gemini calls
    ├── utils/          API error class
    └── seed.js         Sample notes
```

## Screenshots

Place desktop search results and a mobile library screenshot here.

## Limitations and next steps

Everyone with API access shares one library and can delete documents. Use it locally until authentication and ownership checks are added. Listing has no pagination and each search reads the full collection. Pagination and a MongoDB text index could help larger libraries. Keyword matching misses synonyms. Embeddings could help with related phrases. Review AI answers against the originals because the model can make mistakes.
