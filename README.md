# STMU Computer Science Faculty Profiles

A React + Vite project demonstrating reusable components, props and React Router navigation. Clicking a faculty card opens that teacher's detail page.

## Requirements
- Node.js (LTS)
- VS Code (recommended)

## Run the project
1. Extract the ZIP folder.
2. Open the `stmu-faculty-profile` folder in VS Code.
3. Open the terminal in VS Code.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Build for production

```bash
npm run build
```

## Project structure

```text
stmu-faculty-profile/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            (BrowserRouter yahan lagta hai)
    ├── App.jsx             (Routes yahan define hain)
    ├── styles.css
    ├── data/faculty.js
    ├── utils/getInitials.js
    ├── pages/
    │   ├── Home.jsx            -> route "/"
    │   ├── FacultyDetail.jsx   -> route "/faculty/:id"
    │   └── NotFound.jsx        -> route "*"
    └── components/
        ├── Header.jsx
        ├── Footer.jsx
        └── FacultyCard.jsx
```

## Navigation (React Router)

- `main.jsx` app ko `<BrowserRouter>` me wrap karta hai.
- `App.jsx` me routes: `/` (Home) aur `/faculty/:id` (teacher detail).
- `FacultyCard.jsx` poora card `<Link to={`/faculty/${id}`}>` me wrap hai.
- `FacultyDetail.jsx` `useParams()` se id leta hai aur `data/faculty.js` se teacher dhoondta hai.

Detail page par extra info (email, qualification, office, bio, researchAreas, courses) dikhane ke liye `src/data/faculty.js` me teacher ke object me ye fields add kar dein.

## Where Props are used

`Home.jsx` sends five props to the reusable component:

```jsx
<FacultyCard
  id={teacher.id}
  name={teacher.name}
  designation={teacher.designation}
  department={teacher.department}
  image={teacher.image}
/>
```

`FacultyCard.jsx` receives them:

```jsx
function FacultyCard({ id, name, designation, department, image }) {
  // Displays the teacher information
}
```

The same component is reused for every faculty member. The search field filters faculty by name, designation, or department.

## Official data and image source
Faculty directory: https://stmu.edu.pk/computing-faculty-profiles/

Faculty names, designations and image URLs are based on the STMU official directory. Images are loaded from STMU's website, so an internet connection is required to display them. If an image cannot load, the card displays the teacher's initials.

Note: The university may update its faculty list or image URLs. Check the official directory if you need to refresh the project data.
