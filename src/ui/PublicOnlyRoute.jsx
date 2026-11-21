import { Navigate } from "react-router";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, isPending } = useUser();

  if (isPending) return <Spinner />;

  if (isAuthenticated) return <Navigate to="/" replace />;

  return children;
}

export default PublicOnlyRoute;
