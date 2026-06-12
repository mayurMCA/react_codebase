import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import Example1 from "./components/Example1";
import Example2 from "./components/Example2";
import Profile from "./components/Profile";
import Settings from "./components/Settings";
import Sidebar from "./components/Sidebar";

function App() {
  const [active, setActive] = useState("dashboard");

  function renderComponent() {
    switch (active) {
      case "profile":
        return <Profile />;

      case "settings":
        return <Settings />;

      default:
        return <Dashboard />;
    }
  }

  return (
    <>
      <div className="container">
        <Sidebar onSelect = {setActive}/>
        <div className="content">
          {renderComponent()} 
          </div>
      </div>

      {/* <Example1 /> */}
      {/* <Example2 /> */}
    </>
  );
}

export default App;
