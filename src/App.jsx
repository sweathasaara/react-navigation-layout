import { useState } from "react";
import TopNavbar from "./components/TopNavbar";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import "./styles/App.scss";
function App() {
  const [content, setContent] = useState("Dashboard");
  return (
    <div className="app">
      <TopNavbar setContent={setContent} />
      <div className="main-layout">
        <Sidebar setContent={setContent} />
        <Content content={content} />
      </div>
    </div>
  );
}
export default App;