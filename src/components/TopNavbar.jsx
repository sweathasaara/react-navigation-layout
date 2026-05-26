import "../styles/TopNavbar.scss";

function TopNavbar({ setContent }) {

  return (
    <div className="top-navbar">

      <div className="logo"> Navigation Layout</div>

      <div className="nav-menu">

        <div
          className="dropdown"
          onClick={() => setContent("Profile Page")}
        >
          Profile
        </div>

        <div
          className="dropdown"
          onClick={() => setContent("Settings Page")}
        >
          Settings
        </div>

        <div
          className="dropdown"
          onClick={() => setContent("Logout Page")}
        >
          Logout
        </div>

      </div>

    </div>
  );
}

export default TopNavbar;