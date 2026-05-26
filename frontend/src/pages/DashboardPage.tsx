import {
  useEffect,
  useState,
} from "react";

import Navbar from "@/layouts/Navbar";

import Container from "@/layouts/Container";

import api from "@/services/api";

type EventType = {
  id: number;
  title: string;
  city: string;
  venue: string;
  imageUrl: string;
  price: number;
};

function DashboardPage() {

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

          <div>

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

              ORGANIZER DASHBOARD

            </p>

            <h1 className="mt-4 text-5xl font-bold">

              Manage Events

            </h1>
          </div>

          {/* STATS */}

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">

              <p className="text-zinc-500">

                Total Events

              </p>

              <h2 className="mt-4 text-5xl font-bold">

                {events.length}

              </h2>
            </div>

            <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">

              <p className="text-zinc-500">

                Active Cities

              </p>

              <h2 className="mt-4 text-5xl font-bold">

                {
                  new Set(
                    events.map(
                      (e) => e.city
                    )
                  ).size
                }

              </h2>
            </div>

            <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-8">

              <p className="text-zinc-500">

                Average Price

              </p>

              <h2 className="mt-4 text-5xl font-bold">

                ₹
                {
                  events.length > 0

                  ? Math.floor(

                      events.reduce(
                        (
                          acc,
                          curr
                        ) =>
                          acc +
                          curr.price,

                        0
                      ) /
                      events.length
                    )

                  : 0
                }

              </h2>
            </div>
          </div>

          {/* EVENTS */}

          <div className="mt-16">

            <h2 className="text-3xl font-bold">

              Recent Events

            </h2>

            {
              loading ? (

                <p className="mt-6 text-zinc-500">

                  Loading events...

                </p>

              ) : (

                <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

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
                          className="h-56 w-full object-cover"
                        />

                        <div className="p-6">

                          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">

                            {event.city}

                          </p>

                          <h3 className="mt-3 text-2xl font-bold">

                            {event.title}

                          </h3>

                          <p className="mt-2 text-zinc-400">

                            {event.venue}

                          </p>

                          <div className="mt-6 flex items-center justify-between">

                            <span className="text-2xl font-bold">

                              ₹
                              {
                                event.price
                              }

                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )
            }
          </div>
        </section>
      </Container>
    </div>
  );
}

export default DashboardPage;