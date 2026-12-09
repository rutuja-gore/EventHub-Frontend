# EventHub-Frontend
EventHub is a frontend event management platform that allows users to explore events, view event details, and navigate through user and admin dashboards with a clean and interactive interface.
# EventHub – Frontend

EventHub is a frontend event management platform designed to provide users with a simple and interactive interface to explore events and view event details.

## Features

- Home page with event-related content
- Event details page
- User login and registration pages
- User dashboard
- Admin dashboard
- Navigation bar
- Responsive user interface

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Vite

## Project Structure

```text
client/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── EventDetail.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── PaymentSuccess.jsx
│   │   └── PaymentFailed.jsx
│   ├── utils/
│   │   └── axios.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/rutuja-gore/EventHub-Frontend.git
```

2. Navigate to the project folder:

```bash
cd EventHub-Frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Build for Production

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

## Project Type

Frontend-only project.

## Author

Rutuja Gore
