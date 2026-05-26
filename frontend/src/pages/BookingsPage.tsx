import {
  useEffect,
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import Navbar from "@/layouts/Navbar";

import api from "@/services/api";

type Booking = {
  id: number;

  status: string;

  event: {
    title: string;
    city: string;
    venue: string;
    imageUrl: string;
    price: number;
  };

  seats: {
    id: number;
    seatNumber: string;
  }[];

  totalPrice?: number;
};

export default function BookingsPage() {

  const [bookings, setBookings] =
    useState<Booking[]>([]);

  const [loading, setLoading] =
    useState(true);

 useEffect(() => {

  const fetchBookings =
    async () => {

      try {

        const response =
          await api.get(
            "/bookings"
          );

        console.log(
          "BOOKINGS API:",
          response.data
        );

        /*
          SHOW ALL BOOKINGS
          FOR NOW
        */

        setBookings(
          response.data
        );

      } catch (error) {

        console.error(
          "BOOKINGS ERROR:",
          error
        );

      } finally {

        setLoading(false);
      }
    };

  fetchBookings();

}, []);

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="mx-auto max-w-7xl px-8 py-16">

        {/* HEADER */}

        <div className="mb-14">

          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

            BOOKING HISTORY

          </p>

          <h1 className="mt-4 text-6xl font-bold tracking-tight">

            My Bookings

          </h1>

          <p className="mt-5 max-w-2xl text-lg text-zinc-400">

            Access your booked events,
            reserved seats,
            and payment history.

          </p>
        </div>

        {/* LOADING */}

        {
          loading ? (

            <p className="text-zinc-400">

              Loading bookings...

            </p>

          ) : bookings.length === 0 ? (

            <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 px-10 py-20 text-center">

              <h2 className="text-5xl font-bold">

                No Bookings Yet

              </h2>

              <p className="mt-5 text-lg text-zinc-500">

                Your booked events
                will appear here.

              </p>
            </div>

          ) : (

            <div className="grid gap-8 md:grid-cols-2">

              {
                bookings.map(
                  (booking) => {

                    const totalPrice =

                      booking.event.price *

                      booking.seats.length;

                    return (

                      <motion.div

                        key={booking.id}

                        initial={{
                          opacity: 0,
                          y: 20,
                        }}

                        animate={{
                          opacity: 1,
                          y: 0,
                        }}

                        className="overflow-hidden rounded-[32px] border border-zinc-900 bg-zinc-950"
                      >

                        {/* IMAGE */}

                        <img
                          src={
                            booking.event
                              .imageUrl
                          }
                          alt={
                            booking.event
                              .title
                          }
                          className="h-64 w-full object-cover"
                        />

                        {/* CONTENT */}

                        <div className="p-8">

                          <div className="flex items-center justify-between">

                            <span className="rounded-full bg-green-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-green-400">

                              {
                                booking.status
                              }

                            </span>

                            <span className="text-sm text-zinc-500">

                              {
                                booking.event
                                  .city
                              }

                            </span>
                          </div>

                          <h2 className="mt-6 text-4xl font-bold leading-tight">

                            {
                              booking.event
                                .title
                            }

                          </h2>

                          <p className="mt-4 text-zinc-400">

                            {
                              booking.event
                                .venue
                            }

                          </p>

                          {/* SEATS */}

                          <div className="mt-8">

                            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-zinc-500">

                              Reserved Seats

                            </p>

                            <div className="flex flex-wrap gap-3">

                              {
                                booking.seats.map(
                                  (
                                    seat
                                  ) => (

                                    <div
                                      key={
                                        seat.id
                                      }
                                      className="rounded-2xl bg-blue-500/10 px-4 py-3 text-sm font-medium text-blue-400"
                                    >

                                      {
                                        seat.seatNumber
                                      }

                                    </div>
                                  )
                                )
                              }
                            </div>
                          </div>

                          {/* TOTAL */}

                          <div className="mt-10 border-t border-zinc-900 pt-6">

                            <div className="flex items-center justify-between">

                              <span className="text-zinc-500">

                                Total Paid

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
                      </motion.div>
                    );
                  }
                )
              }
            </div>
          )
        }
      </div>
    </div>
  );
}