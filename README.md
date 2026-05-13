# Dolp Anomaliesearch Core© | DOLP Framework™

**Nicht Wahrheitssuche, sondern Erkennung unstimmiger Dynamiken in komplexen Systemen.**

Dolp Anomaliesearch Core© | DOLP Framework™ by Cindy Schmidt 2026

DOLP analysiert sichtbare Narrative, Resonanz, Druck und menschliche Konsequenzen – modular, erklärbar, mit Unsicherheits-Level.

## Pipeline

```text
Oberfläche → Resonanz → Widerspruch → Druck → Anomalie → Kontextbewertung
```

## Module

| Modul | Funktion |
|-------|----------|
| A) Surface Scanner | Sichtbare Narrative & öffentliche Darstellung |
| B) Resonance Engine | Organische vs. künstliche Reaktionen |
| C) Pressure Mapping | Manipulationsdruck & Eskalation |
| D) Anomaly Search | Widersprüche & Brüche |
| E) Human Consequence | Vertrauen, Stress, Eskalationsrisiko |

## Quickstart lokal

```bash
npm install
cp .env.example .env.local
# OpenAI Key in .env.local eintragen
npm run dev
```

Dann öffnen:

```text
http://localhost:3000
```

## Vercel Deployment

1. ZIP entpacken.
2. Ordner in ein neues GitHub-Repository hochladen.
3. Repository in Vercel importieren.
4. In Vercel unter **Settings → Environment Variables** setzen:

```env
OPENAI_API_KEY=dein_openai_key
```

5. Deploy ausführen.

## API

### `POST /api/analyze`

Request:

```json
{
  "content": "Der zu analysierende Text...",
  "context": "Optionaler Kontext"
}
```

Response:

```json
{
  "surface": {},
  "resonance": {},
  "pressure": {},
  "anomalies": {},
  "humanConsequence": {},
  "overallAnomalyScore": 0.42,
  "uncertainty": "mittel",
  "evidenceLevel": "mittel",
  "summary": "...",
  "timestamp": "2026-05-13T..."
}
```

## Hinweis

Diese Version ist ein lauffähiger MVP-Prototyp für GitHub/Vercel. Sie nutzt die OpenAI API serverseitig über eine Next.js API Route. Der API-Key darf nicht ins GitHub-Repository committed werden.

## Lizenz

MIT
