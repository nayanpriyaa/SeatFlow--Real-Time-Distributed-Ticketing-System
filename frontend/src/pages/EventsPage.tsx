import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import api from "@/services/api";

type EventType = {
  id: number;
  title: string;
  description: string;
  city: string;
  venue: string;
  imageUrl: string;
  price: number;
};

function EventsPage() {

  const navigate =
    useNavigate();

  const [
    events,
    setEvents,
  ] = useState<EventType[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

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

        <section className="py-16">

          {/* HEADER */}
          <div>

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

              DISCOVER EVENTS

            </p>

            <h1 className="mt-4 text-5xl font-bold">

              Live Experiences

            </h1>

            <p className="mt-4 max-w-2xl text-lg text-zinc-400">

              Explore concerts,
              movies, conferences,
              and live experiences
              happening around you.

            </p>
          </div>

          {/* CONTENT */}
          {
            loading ? (

              <p className="mt-12 text-zinc-500">

                Loading events...

              </p>

            ) : (

              <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                {events.map(
                  (event) => (

                    <div
                      key={event.id}
                      className="overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950"
                    >

                      <img
                        src={
                          event.imageUrl
                        }
                        alt={
                          event.title
                        }
                        className="h-64 w-full object-cover"
                      />

                      <div className="p-6">

                        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">

                          {event.city}

                        </p>

                        <h2 className="mt-3 text-2xl font-bold">

                          {event.title}

                        </h2>

                        <p className="mt-3 line-clamp-2 text-zinc-400">

                          {event.description}

                        </p>

                        <div className="mt-8 flex items-center justify-between">

                          <div>

                            <p className="text-sm text-zinc-500">

                              Starting From

                            </p>

                            <h3 className="mt-1 text-2xl font-bold">

                              ₹
                              {
                                event.price
                              }

                            </h3>
                          </div>

                          <button
                            onClick={() =>
                              navigate(
                                `/events/${event.id}`,
                                {
                                  state: {
                                    event,
                                  },
                                }
                              )
                            }
                            className="rounded-full bg-white px-5 py-3 font-medium text-black transition hover:bg-zinc-200"
                          >

                            View Event

                          </button>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )
          }
        </section>
      </Container>
    </div>
  );
}

export default EventsPage;