# Avinash Singh — portfolio

Personal portfolio of a Generative AI and Agentic AI engineer: projects, a ResumeIntel AI case study, skills, mobile apps and academics.

Static site: plain HTML, CSS and JavaScript, no build step. All content lives in `data.js`; `app.js` renders every page from it.

## Run locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Update content

- New project: add an object to `projects` in `data.js`.
- New learning or activity: edit `learning` or `activity` in `data.js`.
- Social links: fill `social` in `data.js`; empty ones stay hidden.
