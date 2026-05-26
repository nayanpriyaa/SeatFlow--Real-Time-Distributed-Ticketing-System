import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate =
    useNavigate();

  const token =
    localStorage.getItem("token");

  const role =
    localStorage.getItem("role");

  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (

    <header className="sticky top-0 z-50 border-b border-zinc-900 bg-black/90 backdrop-blur">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* LOGO */}
        <Link to="/">

          <h1 className="text-2xl font-bold tracking-[0.3em] text-white">

            SEATFLOW

          </h1>
        </Link>

        {/* NAV */}
        <nav className="hidden items-center gap-10 md:flex">

          <Link
            to="/events"
            className="text-zinc-400 transition hover:text-white"
          >
            Events
          </Link>

          {token && role === "ORGANIZER" && (

            <>
              <Link
                to="/dashboard"
                className="text-zinc-400 transition hover:text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/my-events"
                className="text-zinc-400 transition hover:text-white"
              >
                My Events
              </Link>
            </>
          )}

          {token && (

            <Link
              to="/bookings"
              className="text-zinc-400 transition hover:text-white"
            >
              Bookings
            </Link>
          )}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">

          {!token ? (

            <>
              <Link to="/login">

                <button className="rounded-full border border-zinc-800 px-5 py-2 text-sm text-white">

                  Login

                </button>
              </Link>

              <Link to="/signup">

                <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black">

                  Get Started

                </button>
              </Link>
            </>

          ) : (

            <>
              {role === "ORGANIZER" && (

                <button
                  onClick={() =>
                    navigate("/create-event")
                  }
                  className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black"
                >

                  Create Event

                </button>
              )}

              <button
                onClick={logout}
                className="rounded-full border border-zinc-800 px-5 py-2 text-sm text-white"
              >

                Logout

              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;