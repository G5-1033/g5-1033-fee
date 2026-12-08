import { useState } from "react";
import { Card } from "./Card";

export function App() {
  const [darkMode, setDarkMode] = useState(false);

  const appStyle = {
    backgroundColor: darkMode ? "black" : "white",
    color: darkMode ? "white" : "black",
    minHeight: "100dvh",
    transition: "all ease 0.3s",
  };

  return (
    <div style={appStyle}>
      <nav className="bh5 bg50 p2 fxc jsb">
        <h1>&#9812;</h1>

        <div>
          <input
            type="text"
            placeholder="search for..."
            className="p2 br3"
          />
        </div>

        <div className="fxc">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg51"
          >
            {darkMode ? "light" : "dark"}
          </button>
          Logout
        </div>
      </nav>

      <section className="h95 fx" style={{ gap: "0" }}>
        <aside className="bg71 p2 w15">Sidebar</aside>

        <main className="p2 w100 fxc">
          <Card
            name={"Naam nahi kaam dekho"}
            darkMode={darkMode}
          />
        </main>
      </section>
    </div>
  );
}