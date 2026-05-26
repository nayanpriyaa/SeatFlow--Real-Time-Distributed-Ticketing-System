import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import Navbar from "@/layouts/Navbar";
import Container from "@/layouts/Container";

import api from "@/services/api";

function PaymentPage() {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const booking =
    location.state?.booking;

  const event =
    location.state?.event;

  const totalPrice =
    event?.price *
    (
      booking?.seats?.length || 0
    );

  /*
    PROCESS PAYMENT
  */

  const completePayment =
    async () => {

      try {

        const response =
          await api.post(
            "/bookings/payment",
            {
              bookingId:
                booking.id,

              success: true,
            }
          );

        /*
          SAVE ONLY
          CURRENT USER
          BOOKINGS
        */

        const existingBookings =
          JSON.parse(
            localStorage.getItem(
              "myBookings"
            ) || "[]"
          );

        const newBooking = {

          ...response.data,

          event,

          totalPrice,
        };

        existingBookings.push(
          newBooking
        );

        localStorage.setItem(
          "myBookings",

          JSON.stringify(
            existingBookings
          )
        );

        navigate(
          "/bookings"
        );

      } catch (error) {

        console.error(error);
      }
    };

  if (!booking) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-black text-white">

        Payment session expired

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Container>

        <section className="grid gap-12 py-16 lg:grid-cols-[1fr_380px]">

          {/* LEFT */}

          <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-10">

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

              PAYMENT METHOD

            </p>

            <h1 className="mt-4 text-6xl font-bold">

              Complete Payment

            </h1>

            <div className="mt-10 space-y-5">

              <input
                placeholder="Cardholder Name"
                className="h-14 w-full rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
              />

              <input
                placeholder="Card Number"
                className="h-14 w-full rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
              />

              <div className="grid grid-cols-2 gap-4">

                <input
                  placeholder="MM / YY"
                  className="h-14 rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
                />

                <input
                  placeholder="CVV"
                  className="h-14 rounded-2xl border border-zinc-800 bg-black px-5 outline-none"
                />
              </div>
            </div>

            <button
              onClick={
                completePayment
              }
              className="mt-10 w-full rounded-full bg-white py-4 font-medium text-black"
            >

              Pay ₹
              {
                totalPrice
              }

            </button>
          </div>

          {/* RIGHT */}

          <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">

            <h2 className="text-4xl font-bold">

              Order Summary

            </h2>

            <img
              src={event.imageUrl}
              alt={event.title}
              className="mt-8 h-56 w-full rounded-3xl object-cover"
            />

            <h3 className="mt-6 text-3xl font-bold">

              {event.title}

            </h3>

            <div className="mt-10 border-t border-zinc-900 pt-8">

              <div className="flex items-center justify-between">

                <span className="text-zinc-500">

                  Seats

                </span>

                <span>

                  {
                    booking.seats
                      ?.length || 0
                  }

                </span>
              </div>

              <div className="mt-5 flex items-center justify-between">

                <span className="text-zinc-500">

                  Total

                </span>

                <span className="text-3xl font-bold">

                  ₹
                  {
                    totalPrice
                  }

                </span>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}

export default PaymentPage;