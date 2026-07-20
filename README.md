# Nasree Hayeesama-ae — Researcher Profile

This is a clean, minimal, data-driven academic profile website. The site is structured so that you never have to edit HTML or CSS to update your content — everything is generated from a single JSON file.

## How to Edit Your Information

All of the content on this website (hero text, education, experience, gallery, projects, and contact links) is stored in a single JSON file.

1. Open `data/profile.json`
2. Find the section you want to edit. For example, to add a new project, scroll down to the `projects` section and add a new object to the `items` array.
3. Save the file. The site will automatically reflect your changes on the next reload.

Example of adding a new experience:
```json
{
  "date": "Aug 2026 – Present",
  "heading": "Master's Student",
  "org": "VISTEC",
  "loc": "Rayong, Thailand",
  "detail": "Working on advanced robotics."
}
```

## Local Development

You don't need any complex build tools to run this site locally. Since it uses pure HTML, CSS, and Vanilla JS, any simple static server will work.

```bash
# Using Python (recommended)
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Deployment to GitHub Pages

This site is fully compatible with GitHub Pages.

1. Push this repository to GitHub.
2. Go to your repository settings on GitHub.
3. Navigate to **Pages** in the left sidebar.
4. Under **Build and deployment**, set the **Source** to `Deploy from a branch`.
5. Under **Branch**, select `main` (or `master`) and save.
6. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.
