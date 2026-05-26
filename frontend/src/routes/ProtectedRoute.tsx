import {
  Navigate,
} from "react-router-dom";

type Props = {
  children: React.ReactNode;

  organizerOnly?: boolean;
};

function ProtectedRoute({
  children,
  organizerOnly,
}: Props) {

  const token =
    localStorage.getItem(
      "token"
    );

  const role =
    localStorage.getItem(
      "role"
    );

  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (
    organizerOnly &&
    role !== "ORGANIZER"
  ) {

    return (
      <Navigate
        to="/events"
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;