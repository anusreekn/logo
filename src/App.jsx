import Sidebar from './components/Sidebar.jsx'
import logo from './assets/logo.png'
import Navbar from './components/Navbar.jsx'
function App(){
  const menuList = [
    "Home",
    "Explore",
    "Subscription",
    "Library",
    "Settings",
  ];
  return(
    <><div style={{ display: "flex" }}>
      <Sidebar
        title="NETFLIX"
        menuItems={menuList}
        bgColor="1e90ff" />
      <Navbar
        placeholder="Search here....."
        buttonText="Create"
        profileIcon="👤" />
    </div><div stules={{ padding: "20px" }}>
        <h1>MAIN CONTENT AREA</h1></div></>
  );
}
export default App