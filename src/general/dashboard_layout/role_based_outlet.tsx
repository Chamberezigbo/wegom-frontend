import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "../../redux/store";

/** Only logged-in admins may open the dashboard on the church website. */
const RoleBasedOutlet = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  if (user?.role !== "admin") return <Navigate to="/admin/portal" replace />;
  return <Outlet context={{ role: "admin" }} />;
};

export default RoleBasedOutlet;
