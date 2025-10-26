My Ticket App – Frontend Wizards Stage 2 (React Version)

 Overview
My Ticket App is a **multi-framework ticket management web application** built for the **Frontend Wizards Stage 2 Challenge**.  
This repository contains the **React implementation** — featuring a clean UI, authentication simulation, protected routes, and full CRUD functionality for tickets.

---

 Features

 1️⃣ Landing Page
- Hero section with **wavy SVG background** and **decorative circles**  
- Responsive **Call-to-Action buttons**: “Login” and “Get Started”  
- Card-styled feature section and footer  

 2️⃣ Authentication
- Login & Signup pages with client-side validation  
- Inline error messages + toast notifications  
- Session stored in `localStorage` under the key: **`ticketapp_session`**  
- Redirects automatically to dashboard upon login/signup  

 3️⃣ Dashboard
- Displays summary statistics:
  - Total tickets  
  - Open tickets  
  - In Progress tickets  
  - Closed tickets  
- Includes button to navigate to the Ticket Management screen  

 4️⃣ Ticket Management (CRUD)
- Create, View, Edit and Delete tickets  
- Field validation for title and status  
- Inline errors and toast messages  
- Real-time updates stored in `localStorage` under key **`ticketapp_tickets`**

 5️⃣ Consistent Layout & Styling
- Unified color palette and component layout across pages  
- Max-width `1440px`, centered content  
- Fully responsive for mobile, tablet and desktop  
- Accessible labels, contrast, and focus states  

---

  Tech Stack

| Purpose | Library / Framework |
|----------|--------------------|
| UI Framework | **React 18 (Vite)** |
| Routing | **react-router-dom** |
| Notifications | **react-hot-toast** |
| State / Storage | **localStorage API** |
| Styling | **Custom CSS (style.css)** |

---

 📁 Folder Structure

my-ticket-app/
├── src/
│ ├── components/
│ │ └── Navbar.jsx
│ ├── lib/
│ │ └── storage.js
│ ├── pages/
│ │ ├── auth/
│ │ │ ├── login.jsx
│ │ │ └── signup.jsx
│ │ ├── dashboard.jsx
│ │ ├── tickets.jsx
│ │ └── landing.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── style.css
├── package.json
└── README.md


---

Setup Instructions

 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/my-ticket-app.git
cd my-ticket-app

2️⃣ Install Dependencies
npm install

3️⃣ Run the App
npm run dev


Then open the URL shown in your terminal (e.g. http://localhost:5173).
 Test User Credentials
Field	Value
Email	test@user.com
Password	1234

Use these to log in immediately after launching.

 Authentication Logic

Successful login/signup calls setSession("true").

The session token is stored in localStorage.

Protected routes redirect unauthorized users to /auth/login.

Logout clears the session and returns to the Landing page.

🎨 Design Consistency

Max width 1440 px (centered layout)

Reusable .btn-primary, .container, .stats-grid, and .ticket-card classes

Decorative elements (circles + SVG waves) in Landing page

Colors:

open → Green tone (#22c55e)

in_progress → Amber tone (#f59e0b)

closed → Gray tone (#6b7280)

 Navigation Flow
Landing Page
 ├── Login → Dashboard → Tickets → CRUD
 └── Signup → Dashboard → Tickets → CRUD

Accessibility Notes

Semantic HTML tags used across pages

High contrast colors for readability

Focusable buttons and inputs with visible outline

Known Issues / Future Improvements

JSON Server or mock API could replace localStorage for real data persistence.

Dark/light mode switch can be added for extra polish.

Toast messages could be enhanced with icons and timeouts.

 Stage 2 Task Requirement Checklist

✅ Landing Page with SVG wave & decorations
✅ Login + Signup pages with validation
✅ Protected routes and auth simulation
✅ Dashboard with stats
✅ Ticket CRUD management page
✅ Responsive 1440 px layout
✅ Error handling + notifications
✅ README documentation (you’re reading it )

👤 Author

Favour Onyinyechi Udeh
Frontend Developer | Frontend Wizards Stage 2 Participant
GitHub: https://github.com/favourite2024


