import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import Navbar from "@/layouts/Navbar";
import Container from "@/layouts/Container";

function EventDetailsPage() {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const event =
    location.state?.event;

  const handleBooking =
    () => {

      navigate(
        `/events/${event.id}/seats`,
        {
          state: {
            event,
          },
        }
      );
    };

  if (!event) {

    return (
      <div className="p-10 text-white">

        Event not found

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Container>

        <section className="py-16">

          <img
            src={event.imageUrl}
            alt={event.title}
            className="h-[500px] w-full rounded-[32px] object-cover"
          />

          <div className="mt-10 max-w-4xl">

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

              LIVE EVENT

            </p>

            <h1 className="mt-4 text-6xl font-bold">

              {event.title}

            </h1>

            <p className="mt-6 text-lg leading-relaxed text-zinc-400">

              {event.description}

            </p>

            <div className="mt-10 flex items-center justify-between">

              <div>

                <p className="text-zinc-500">

                  Starting From

                </p>

                <h2 className="mt-2 text-4xl font-bold">

                  ₹{event.price}

                </h2>
              </div>

              <button
                onClick={handleBooking}
                className="rounded-full bg-white px-8 py-4 font-medium text-black"
              >

                Book Tickets

              </button>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}

export default EventDetailsPage;