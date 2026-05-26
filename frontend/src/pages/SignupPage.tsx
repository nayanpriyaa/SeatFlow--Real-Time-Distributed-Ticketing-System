import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import api from "@/services/api";

function SignupPage() {

  const navigate =
    useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [role, setRole] =
    useState("USER");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const handleSignup =
    async () => {

      try {

        setLoading(true);

        await api.post(
          "/auth/signup",
          {
            name,
            email,
            password,
            role,
          }
        );

        /*
          STORE EMAIL
        */

        localStorage.setItem(
          "email",
          email
        );

        navigate("/login");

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

              JOIN SEATFLOW

            </p>

            <h1 className="mt-4 text-6xl font-bold leading-tight tracking-tight">

              Start Your
              <br />
              Live Event Journey

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">

              Join as a user
              or organizer and
              experience seamless
              real-time ticket booking.

            </p>
          </div>

          {/* RIGHT */}
          <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-10">

            <h2 className="text-4xl font-bold">

              Create Account

            </h2>

            {/* ROLE */}
            <div className="mt-8 grid grid-cols-2 gap-4">

              <button
                type="button"
                onClick={() =>
                  setRole("USER")
                }
                className={`rounded-2xl border px-5 py-4 transition

                ${
                  role === "USER"

                  ? "border-white bg-white text-black"

                  : "border-zinc-800 bg-black text-white"
                }
                `}
              >

                User

              </button>

              <button
                type="button"
                onClick={() =>
                  setRole(
                    "ORGANIZER"
                  )
                }
                className={`rounded-2xl border px-5 py-4 transition

                ${
                  role === "ORGANIZER"

                  ? "border-white bg-white text-black"

                  : "border-zinc-800 bg-black text-white"
                }
                `}
              >

                Organizer

              </button>
            </div>

            {/* FORM */}
            <div className="mt-8 space-y-5">

              <input
                placeholder="Full Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="h-14 w-full rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
              />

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
              onClick={handleSignup}
              disabled={loading}
              className="mt-8 w-full rounded-full bg-white py-4 font-medium text-black transition hover:bg-zinc-200"
            >

              {
                loading
                  ? "Creating..."
                  : "Create Account"
              }

            </button>

            <p className="mt-8 text-center text-zinc-500">

              Already have an account?{" "}

              <Link
                to="/login"
                className="text-white"
              >

                Login

              </Link>
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}

export default SignupPage;