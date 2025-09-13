import { Outlet } from "react-router-dom";
import NavBar1 from "../components/NavBar1.jsx";

export default function Layout() {
  return (
    <div>
      <NavBar1 />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
