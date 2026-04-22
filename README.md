# to-do-list. 

An intermediate to-do list app built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just open 'index.html' and it works.



# What's different from a basic to-do app

- **Tasks persist** — saved to 'localStorage', so they survive page refreshes
- **Filter tabs** — switch between All, Active, and Completed views
- **Animated interactions** — tasks slide in when added, slide out when deleted
- **Input shake** — shakes red instead of an annoying alert when you try to add an empty task
- **Custom checkboxes** — default browser checkbox replaced with a clean circular one
- **Delete on hover** — delete button only appears when you hover over a task
- **Clear completed** — wipe all done tasks in one click
- **Live counter** — shows how many tasks are still pending in the header



# How to run it

No setup needed.

```bash
git clone https://github.com/ckuzodinma/to-do-list.git
cd To-do-list
open index.html
```

Or just double-click `index.html`.



# Project structure

```
to do list/
 index.html     # Structure and markup
 style.css      # Dark theme, animations, layout
 script.js      # App logic, localStorage, rendering
 README.md
```

Three files, no build step, no node_modules.



# Features at a glance

 Feature | How it works 

| Add task | Click `+` or press `Enter` |
| Complete task | Click the circle checkbox |
| Delete task | Hover over a task → click `✕` |
| Filter tasks | All / Active / Completed tabs |
| Clear done tasks | "Clear completed" in the footer |
| Persistence | localStorage — survives refresh and browser close |



# Built with

- **HTML / CSS / JavaScript** — vanilla, no frameworks
- **Google Fonts** — Syne (headings) + Nunito (body)
- **localStorage API** — for persistence between sessions



# Notes

- Tasks are stored under the key `to do list-tasks` in localStorage. You can inspect or clear them in DevTools → Application → Local Storage.
- The delete button is hidden until you hover over a task. On mobile it's always visible since there's no hover.
- `escapeHTML()` in `script.js` sanitises task text before injecting it into innerHTML — prevents basic XSS.



# License

MIT
