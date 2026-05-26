import TreeMenu from "./TreeMenu";
import "../styles/Sidebar.scss";
function Sidebar({ setContent }) {
  const employeeItems = ["Employee List","Attendance","Payroll" ];
  const reportItems = ["Monthly Reports","Yearly Reports"  ];
  return (
    <div className="sidebar">
      <div className="menu-item" onClick={() => setContent("Dashboard")} > Dashboard</div>
      <TreeMenu title="Employee" items={employeeItems} setContent={setContent} />
      <TreeMenu title="Reports" items={reportItems} setContent={setContent}/>
      <div className="menu-item" onClick={() => setContent("Settings")}> Settings </div>
    </div>
  );
}

export default Sidebar;