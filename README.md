# Little Lemon — Restaurant Booking App

Simple front-end restaurant booking app built with React and Vite for a Front-End Developer Capstone Project.

Features
- Accessible booking form with Name, Date, Time, Number of Guests, and Occasion
- Inline validation and accessible error messages
- Confirmation screen with aria-live="polite"
- Responsive layout and Little Lemon color theme (yellow & green)

Setup
1. Install dependencies
```powershell
npm install
```
2. Run development server
```powershell
npm run dev
```
3. Run tests
```powershell
npm test
```

Author
- Your Name (replace in README)

Accessibility & Responsiveness
- All form controls are associated with labels and include aria attributes for screen readers.
- Confirmation is announced via `aria-live="polite"`.
- Layout is responsive and stacks fields on narrow screens.

Notes
- This repository includes unit tests using React Testing Library & Vitest.
- To publish to GitHub: initialize a repo, commit, create a remote, and push. See the Git Setup section below.

Git Setup (local)
```powershell
git init
git add .
git commit -m "feat: initial Little Lemon booking app"
# create a repo on GitHub then add the remote and push
git remote add origin https://github.com/your-username/your-repo.git
git branch -M main
git push -u origin main
```

