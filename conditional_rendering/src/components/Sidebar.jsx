function Sidebar({onSelect}) {
  return (
    <div className="sidebar">
      <button onClick={() => onSelect("dashboard")}>Dashboard</button>
      <button onClick={() => onSelect("profile")}>Profile</button>
      <button onClick={() => onSelect("settings")}>Settings</button>
    </div>
  );
}

export default Sidebar;
