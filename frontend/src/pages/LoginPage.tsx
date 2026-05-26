import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import api from "@/services/api";

function LoginPage() {

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const handleLogin =
    async () => {

      try {

        setLoading(true);

        const response =
          await api.post(
            "/auth/login",
            {
              email,
              password,
            }
          );

        /*
          STORE AUTH
        */

        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "role",
          response.data.role
        );

        /*
          IMPORTANT
        */

        localStorage.setItem(
          "email",
          response.data.email
        );

        /*
          NAVIGATION
        */

        if (
          response.data.role ===
          "ORGANIZER"
        ) {

          navigate(
            "/dashboard"
          );

        } else {

          navigate(
            "/events"
          );
        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Container>

        <section className="grid min-h-[85vh] items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}
          <div>

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

              WELCOME BACK

            </p>

            <h1 className="mt-4 text-6xl font-bold leading-tight tracking-tight">

              Access Your
              <br />
              Event Dashboard

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">

              Manage bookings,
              discover live events,
              and continue your
              SeatFlow experience.

            </p>
          </div>

          {/* RIGHT */}
          <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-10">

            <h2 className="text-4xl font-bold">

              Login

            </h2>

            <div className="mt-8 space-y-5">

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="h-14 w-full rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="h-14 w-full rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="mt-8 w-full rounded-full bg-white py-4 font-medium text-black transition hover:bg-zinc-200"
            >

              {
                loading
                  ? "Signing In..."
                  : "Login"
              }

            </button>

            <p className="mt-8 text-center text-zinc-500">

              Don’t have an account?{" "}

              <Link
                to="/signup"
                className="text-white"
              >

                Create Account

              </Link>
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}

export default LoginPage;