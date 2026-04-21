"Nexus Developer Dashboard".

This single-page application will combine a personal profile with a dynamic, filterable job board.The Mission: Build the "Nexus Dev Portal"
Construct a React application using Vite that displays a user's professional profile and a live list of job openings.

You must follow the architectural requirements below to ensure every topic is exercised.
Phase 1: The Setup & EnvironmentScaffold: Create a new project using npm create vite@latest.Cleanse: Remove App.css, index.css, and all boilerplate inside App.jsx.

Phase 2: Data & Architecture
Create a file named data.js using Named Exports for:
A User Object: Containing name, role, bio, and isAvailable (boolean).
A Jobs Array: An array of at least 4 objects, each with id, title, company, location, salary, and isNew (boolean).
Component Tree Requirement:
App (Parent)
Header (Static)
ProfileSection (Receives User Object)
JobBoard (Container)
JobCard (Mapped instances)
Footer (Static)
Phase 3: JSX & Logic ImplementationThe Profile:
Pass the User Object as a prop to ProfileSection.
Use destructuring in the function parameters.
Use a Ternary Operator to display a green "Hiring Me" badge if isAvailable is true, or a gray "Not Looking" badge if false.
The Job Board:
Map over the Jobs Array inside the JobBoard component.
The Key Rule: Assign a unique key to each JobCard using the job's ID (not the array index).
Conditional Styles: Use the Logical AND (&&) operator to show a "🔥 Hot" badge only if isNew is true.
Attributes:
Use className for styling and ensure all self-closing tags (like <img /> or <br />) are properly formatted. Wrap the JobBoard content in a Fragment (<>...</>) to avoid extra div nesting.
