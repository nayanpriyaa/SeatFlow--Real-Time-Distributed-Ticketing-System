import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import api from "@/services/api";

import { toast } from "sonner";

type EventType = {
  id: number;
  title: string;
  description: string;
  city: string;
  venue: string;
  imageUrl: string;
  price: number;
};

function MyEventsPage() {

  const [events, setEvents] =
    useState<EventType[]>([]);

  const [loading, setLoading] =
    useState(true);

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

  useEffect(() => {

    fetchEvents();

  }, []);

  const deleteEvent =
    async (id: number) => {

      try {

        await api.delete(
          `/events/${id}`
        );

        setEvents(
          events.filter(
            (event) =>
              event.id !== id
          )
        );

        toast.success(
          "Event deleted"
        );

      } catch (error) {

        console.error(error);

        toast.error(
          "Failed to delete event"
        );
      }
    };

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Container>

        <section className="py-16">

          {/* HEADER */}
          <div className="mb-12">

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

              ORGANIZER PANEL

            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight">

              My Events

            </h1>

            <p className="mt-4 max-w-2xl text-lg text-zinc-400">

              Manage your live events,
              monitor listings,
              and update experiences
              in real time.

            </p>
          </div>

          {/* LOADING */}
          {loading ? (

            <div className="py-20 text-zinc-500">

              Loading events...

            </div>

          ) : (

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

              {events.map((event) => (

                <motion.div

                  key={event.id}

                  initial={{
                    opacity: 0,
                    y: 20,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    duration: 0.3,
                  }}

                  className="group overflow-hidden rounded-[32px] border border-zinc-900 bg-zinc-950"
                >

                  {/* IMAGE */}
                  <div className="overflow-hidden">

                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="h-[280px] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-6">

                    <div className="flex items-center justify-between">

                      <p className="text-sm text-zinc-500">

                        {event.city}

                      </p>

                      <div className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-400">

                        LIVE

                      </div>
                    </div>

                    <h2 className="mt-4 text-2xl font-semibold leading-tight">

                      {event.title}

                    </h2>

                    <p className="mt-3 line-clamp-2 text-zinc-400">

                      {event.description}

                    </p>

                    {/* FOOTER */}
                    <div className="mt-8 flex items-center justify-between">

                      <div>

                        <p className="text-sm text-zinc-500">

                          Starting From

                        </p>

                        <h3 className="mt-1 text-2xl font-bold">

                          ₹{event.price}

                        </h3>
                      </div>

                      <div className="flex gap-3">

                        <button className="rounded-full border border-zinc-700 px-5 py-3 text-sm transition hover:border-zinc-500">

                          Edit

                        </button>

                        <button
                          onClick={() =>
                            deleteEvent(
                              event.id
                            )
                          }
                          className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200"
                        >

                          Delete

                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}

export default MyEventsPage;