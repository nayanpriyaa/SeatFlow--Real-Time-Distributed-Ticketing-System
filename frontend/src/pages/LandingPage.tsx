import {
  motion,
} from "framer-motion";

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import { Button } from "@/components/ui/button";

import api from "@/services/api";

type Event = {
  id: number;

  title: string;

  description: string;

  venue: string;

  city: string;

  imageUrl: string;

  price: number;

  eventDate: string;
};

function LandingPage() {

  const navigate =
    useNavigate();

  const [events, setEvents] =
    useState<Event[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchEvents =
      async () => {

        try {

          const response =
            await api.get(
              "/events"
            );

          setEvents(
            response.data
          );

        } catch (error) {

          console.error(error);

        } finally {

          setLoading(false);
        }
      };

    fetchEvents();

  }, []);

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Container>

        {/* HERO SECTION */}

        <section className="flex min-h-[90vh] flex-col items-center justify-center text-center">

          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.6,
            }}

            className="max-w-5xl"
          >

            <p className="mb-6 text-sm uppercase tracking-[0.4em] text-zinc-500">

              LIVE EVENT EXPERIENCE

            </p>

            <h1 className="text-6xl font-bold leading-tight tracking-tight md:text-8xl">

              Book Live Events
              <br />
              Without Missing
              <br />
              Your Perfect Seat

            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">

              Real-time ticket booking,
              live seat availability,
              and immersive event
              experiences powered by
              SeatFlow.

            </p>

            <div className="mt-12 flex items-center justify-center gap-5">

              <Button

                onClick={() =>
                  navigate(
                    "/events"
                  )
                }

                className="h-14 rounded-full bg-white px-8 text-black hover:bg-zinc-200"
              >

                Explore Events

              </Button>
            </div>
          </motion.div>
        </section>

        {/* EVENTS SECTION */}

        <section className="pb-32">

          <div className="mb-14">

            <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">

              LIVE EVENTS

            </p>

            <h2 className="mt-4 text-5xl font-bold">

              Trending Events

            </h2>

            <p className="mt-4 max-w-2xl text-zinc-400">

              Explore live events created
              by organizers in real-time.

            </p>
          </div>

          {
            loading ? (

              <div className="py-20 text-center text-zinc-500">

                Loading events...

              </div>

            ) : events.length === 0 ? (

              <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 px-10 py-20 text-center">

                <h3 className="text-4xl font-bold">

                  No Events Yet

                </h3>

                <p className="mt-4 text-zinc-500">

                  Events created by organizers
                  will appear here.

                </p>
              </div>

            ) : (

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                {
                  events.map(
                    (event) => (

                      <motion.div

                        key={event.id}

                        initial={{
                          opacity: 0,
                          y: 30,
                        }}

                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}

                        viewport={{
                          once: true,
                        }}

                        transition={{
                          duration: 0.4,
                        }}

                        className="overflow-hidden rounded-[32px] border border-zinc-900 bg-zinc-950"
                      >

                        {/* IMAGE */}

                        <img
                          src={
                            event.imageUrl
                          }
                          alt={
                            event.title
                          }
                          className="h-64 w-full object-cover"
                        />

                        {/* CONTENT */}

                        <div className="p-8">

                          <div className="flex items-center justify-between">

                            <span className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white">

                              {
                                event.city
                              }

                            </span>

                            <span className="text-sm text-zinc-500">

                              ₹
                              {
                                event.price
                              }

                            </span>
                          </div>

                          <h3 className="mt-6 text-3xl font-bold leading-tight">

                            {
                              event.title
                            }

                          </h3>

                          <p className="mt-4 line-clamp-3 text-zinc-400">

                            {
                              event.description
                            }

                          </p>

                          <div className="mt-8 flex items-center justify-between">

                            <div>

                              <p className="text-sm text-zinc-500">

                                Venue

                              </p>

                              <p className="mt-1 font-medium">

                                {
                                  event.venue
                                }

                              </p>
                            </div>

                            <Button

                              onClick={() =>
                                navigate(
                                  `/events/${event.id}`
                                )
                              }

                              className="rounded-full bg-white px-6 text-black hover:bg-zinc-200"
                            >

                              Book Now

                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )
                  )
                }
              </div>
            )
          }
        </section>
      </Container>
    </div>
  );
}

export default LandingPage;