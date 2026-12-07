
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  Navigate
} from "react-router-dom";

import "./App.css";

// Navigation Bar
function Navbar({ username, setUsername }) {
  const handleLogin = () => {
    const name = prompt("Enter your name:");

    if (name && name.trim() !== "") {
      localStorage.setItem("username", name.trim());
      setUsername(name.trim());
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        {"\u{1F310}"} MyWebsite
      </div>

      <div className="nav-links">
        <NavLink to="/">Page 1</NavLink>
        <NavLink to="/page2">Page 2</NavLink>
        <NavLink to="/page3">Page 3</NavLink>
      </div>

      <div className="auth">
        {username ? (
          <>
            <span>Hi, {username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <button onClick={handleLogin}>Login</button>
        )}
      </div>

    </nav>
  );
}

// Page 1
function Home() {
  return (
    <div className="page home">
      <h1>This is Home Page</h1>
      <p>Welcome to my website!</p>
    </div>
  );
}

// Page 2 Layout
function PageTwo() {
  return (
    <div className="page-two">

      <aside className="sidebar">
        <h2>Sidebar</h2>

        <NavLink to="/page2/link1">
          Link 1
        </NavLink>

        <NavLink to="/page2/link2">
          Link 2
        </NavLink>
      </aside>

      <div className="display-screen">
        <Outlet />
      </div>

    </div>
  );
}

// Link 1 Display
function LinkOne() {
  return (
    <div>
      <h1>Link 1</h1>
      <p>This is the first display screen.</p>
    </div>
  );
}

// Link 2 Display
function LinkTwo() {
  return (
    <div>
      <h1>Link 2</h1>
      <p>This is the second display screen.</p>
    </div>
  );
}

// Page 3 - Error 404
function ErrorPage() {
  return (
    <div className="page error-page">
      <h1>404</h1>
      <h2>Page Not Found!</h2>
      <p>Sorry, the page you are looking for does not exist.</p>
      <NavLink to="/">Go to Home</NavLink>
    </div>
  );
}

// Main App
function App() {
  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );

  return (
    <BrowserRouter>

      <Navbar
        username={username}
        setUsername={setUsername}
      />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/page2" element={<PageTwo />}>
          <Route index element={<Navigate to="link1" replace />} />
          <Route path="link1" element={<LinkOne />} />
          <Route path="link2" element={<LinkTwo />} />
        </Route>

        <Route path="/page3" element={<ErrorPage />} />

        <Route path="*" element={<ErrorPage />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
