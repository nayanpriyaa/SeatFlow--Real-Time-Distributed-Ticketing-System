import {
  useEffect,
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import SockJS from "sockjs-client/dist/sockjs";

import {
  Client,
} from "@stomp/stompjs";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import api from "@/services/api";

type SeatStatus =
  | "AVAILABLE"
  | "LOCKED"
  | "BOOKED";

type Seat = {
  id: number;
  seatNumber: string;
  status: SeatStatus;
};

function SeatSelectionPage() {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const event =
    location.state?.event;

  const [
    seats,
    setSeats,
  ] = useState<Seat[]>([]);

  const [
    selectedSeats,
    setSelectedSeats,
  ] = useState<Seat[]>([]);

  const [
    timer,
    setTimer,
  ] = useState(300);

  /*
    FETCH REAL SEATS
  */

  useEffect(() => {

    if (!event) return;

    const fetchSeats =
      async () => {

        try {

          const response =
            await api.get(
              `/seats/${event.id}`
            );

          setSeats(
            response.data
          );

        } catch (error) {

          console.error(error);
        }
      };

    fetchSeats();

  }, [event]);

  /*
    WEBSOCKET
  */

  useEffect(() => {

    const socket =
      new SockJS(
        "http://localhost:8080/ws"
      );

    const stompClient =
      new Client({

        webSocketFactory:
          () => socket,

        reconnectDelay: 5000,

        onConnect: () => {

          stompClient.subscribe(

            "/topic/seats",

            (message) => {

              const update =
                JSON.parse(
                  message.body
                );

              setSeats(
                (prev) =>
                  prev.map(
                    (seat) =>

                      seat.id ===
                      update.seatId

                        ? {
                            ...seat,
                            status:
                              update.status,
                          }

                        : seat
                  )
              );
            }
          );
        },
      });

    stompClient.activate();

    return () => {

      stompClient.deactivate();
    };

  }, []);

  /*
    TIMER
  */

  useEffect(() => {

    if (
      selectedSeats.length === 0
    ) return;

    const interval =
      setInterval(() => {

        setTimer(
          (prev) => {

            if (prev <= 1) {

              clearInterval(
                interval
              );

              setSelectedSeats(
                []
              );

              return 300;
            }

            return prev - 1;
          }
        );

      }, 1000);

    return () =>
      clearInterval(
        interval
      );

  }, [selectedSeats]);

  /*
    LOCK SEAT
  */

  const lockSeat =
    async (
      seatId: number
    ) => {

      await api.post(
        `/seats/lock/${seatId}`
      );
    };

  /*
    SELECT
  */

  const toggleSeat =
    async (
      seat: Seat
    ) => {

      if (
        seat.status ===
          "BOOKED" ||

        seat.status ===
          "LOCKED"
      ) return;

      try {

        await lockSeat(
          seat.id
        );

        setSelectedSeats(
          (prev) =>

            prev.find(
              (s) =>
                s.id === seat.id
            )

              ? prev.filter(
                  (s) =>
                    s.id !== seat.id
                )

              : [...prev, seat]
        );

        setSeats(
          (prev) =>
            prev.map(
              (s) =>

                s.id === seat.id

                  ? {
                      ...s,
                      status:
                        "LOCKED",
                    }

                  : s
            )
        );

      } catch (error) {

        console.error(error);
      }
    };

  /*
    CREATE BOOKING
  */

  const handleBooking =
    async () => {

      try {

        const response =
          await api.post(
            "/bookings",
            {
              eventId:
                event.id,

              seatIds:
                selectedSeats.map(
                  (seat) =>
                    seat.id
                ),
            }
          );

        const booking =
          response.data;

        booking.totalPrice =
          selectedSeats.length *
          event.price;

        navigate(
          "/payment",
          {
            state: {
              booking,
              event,
            },
          }
        );

      } catch (error) {

        console.error(error);
      }
    };

  if (!event) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-black text-white">

        Event not found

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Container>

        <section className="grid gap-14 py-16 lg:grid-cols-[1fr_360px]">

          {/* LEFT */}

          <div>

            <h1 className="text-6xl font-bold">

              Select Your Seats

            </h1>

            <div className="mt-20">

              <div className="mx-auto h-3 w-full max-w-2xl rounded-full bg-zinc-700" />

              <p className="mt-6 text-center text-sm uppercase tracking-[0.4em] text-zinc-500">

                Stage / Screen

              </p>
            </div>

            <div className="mt-14 grid grid-cols-5 gap-4 md:grid-cols-10">

              {seats.map(
                (seat) => {

                  const isSelected =
                    selectedSeats.find(
                      (s) =>
                        s.id === seat.id
                    );

                  return (

                    <motion.button
                      key={seat.id}
                      whileTap={{
                        scale: 0.95,
                      }}
                      onClick={() =>
                        toggleSeat(
                          seat
                        )
                      }
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-medium transition

                      ${
                        seat.status ===
                        "BOOKED"

                          ? "cursor-not-allowed bg-red-600 text-white"

                          : seat.status ===
                            "LOCKED"

                          ? "cursor-not-allowed bg-yellow-500 text-black"

                          : isSelected

                          ? "bg-white text-black"

                          : "bg-zinc-950 text-white hover:bg-zinc-900"
                      }
                      `}
                    >

                      {
                        seat.seatNumber
                      }

                    </motion.button>
                  );
                }
              )}
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-zinc-500">

              <div className="flex items-center gap-3">

                <div className="h-4 w-4 rounded border border-zinc-700" />

                Available

              </div>

              <div className="flex items-center gap-3">

                <div className="h-4 w-4 rounded bg-yellow-500" />

                Locked

              </div>

              <div className="flex items-center gap-3">

                <div className="h-4 w-4 rounded bg-red-600" />

                Booked

              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">

            <h2 className="text-5xl font-bold">

              Your Selection

            </h2>

            {selectedSeats.length > 0 && (

              <div className="mt-8 rounded-3xl border border-zinc-800 bg-black p-6">

                <p className="text-zinc-500">

                  Seats locked for

                </p>

                <h3 className="mt-2 text-5xl font-bold">

                  {
                    Math.floor(
                      timer / 60
                    )
                  }
                  :
                  {
                    String(
                      timer % 60
                    ).padStart(
                      2,
                      "0"
                    )
                  }

                </h3>
              </div>
            )}

            <div className="mt-10">

              <p className="text-zinc-500">

                Tickets

              </p>

              <h3 className="mt-2 text-5xl font-bold">

                {
                  selectedSeats.length
                }

              </h3>

              <div className="mt-8 border-t border-zinc-900 pt-8">

                <div className="flex items-center justify-between">

                  <span className="text-zinc-500">

                    Total

                  </span>

                  <span className="text-4xl font-bold">

                    ₹
                    {
                      selectedSeats.length *
                      event.price
                    }

                  </span>
                </div>
              </div>
            </div>

            <button
              disabled={
                selectedSeats.length ===
                0
              }
              onClick={
                handleBooking
              }
              className="mt-10 w-full rounded-full bg-white py-4 font-medium text-black disabled:opacity-40"
            >

              Continue To Payment

            </button>
          </div>
        </section>
      </Container>
    </div>
  );
}

export default SeatSelectionPage;