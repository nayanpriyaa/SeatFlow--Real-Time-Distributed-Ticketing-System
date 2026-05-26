import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LandingPage
  from "@/pages/LandingPage";

import LoginPage
  from "@/pages/LoginPage";

import SignupPage
  from "@/pages/SignupPage";

import DashboardPage
  from "@/pages/DashboardPage";

import EventsPage
  from "@/pages/EventsPage";

import EventDetailsPage
  from "@/pages/EventDetailsPage";

import SeatSelectionPage
  from "@/pages/SeatSelectionPage";

import PaymentPage
  from "@/pages/PaymentPage";

import BookingsPage
  from "@/pages/BookingsPage";

import CreateEventPage
  from "@/pages/CreateEventPage";

import MyEventsPage
  from "@/pages/MyEventsPage";

import ProtectedRoute
  from "./ProtectedRoute";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* PUBLIC */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        {/* EVENTS */}
        <Route
          path="/events"
          element={<EventsPage />}
        />

        <Route
          path="/events/:id"
          element={<EventDetailsPage />}
        />

        {/* PROTECTED */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>

              <DashboardPage />

            </ProtectedRoute>
          }
        />

        <Route
          path="/events/:id/seats"
          element={
            <ProtectedRoute>

              <SeatSelectionPage />

            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute>

              <PaymentPage />

            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings"
          element={
            <ProtectedRoute>

              <BookingsPage />

            </ProtectedRoute>
          }
        />

       <Route
  path="/create-event"
  element={
    <ProtectedRoute
      organizerOnly
    >
      <CreateEventPage />
    </ProtectedRoute>
  }
/>

        <Route
          path="/my-events"
          element={
            <ProtectedRoute>

              <MyEventsPage />

            </ProtectedRoute>
          }
        />

        {/* FALLBACK */}
        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;