import { useState } from "react";
import { motion } from "framer-motion";
import { AxiosError } from "axios";

import Sidebar from "@/components/dashboard/Sidebar";
import api from "@/services/api";
import { toast } from "sonner";
export default function CreateEventPage() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    venue: "",
    city: "",
    price: "",
    totalSeats: "",
    imageUrl: "",
    eventDate: "",
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const token =
        localStorage.getItem("token");

      console.log("TOKEN:", token);

      const payload = {
        ...formData,

        price: Number(
          formData.price
        ),

        totalSeats: Number(
          formData.totalSeats
        ),

        eventDate: new Date(
          formData.eventDate
        ).toISOString(),
      };

      const response =
        await api.post(
          "/events",
          payload,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      console.log(
        "EVENT CREATED:",
        response.data
      );

     toast.success(
    "Event created successfully"
);

      setFormData({
        title: "",
        description: "",
        venue: "",
        city: "",
        price: "",
        totalSeats: "",
        imageUrl: "",
        eventDate: "",
      });

    } catch (error) {

      console.error(error);

      const axiosError =
        error as AxiosError<{
          message: string;
        }>;

     toast.error(
  axiosError.response?.data?.message ||
  "Failed to create event"
);

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex">

      <Sidebar />

      <main className="flex-1 overflow-y-auto px-12 py-10">

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
          className="mx-auto max-w-3xl"
        >

          {/* HEADER */}

          <h1 className="text-5xl font-semibold tracking-tight">
            Create Event
          </h1>

          <p className="mt-3 mb-10 text-zinc-400">
            Launch and manage live experiences in real time.
          </p>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* TITLE */}

            <div>

              <label className="text-sm text-zinc-300">
                Event Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* DESCRIPTION */}

            <div>

              <label className="text-sm text-zinc-300">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                required
                className="mt-2 w-full resize-none rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* VENUE + CITY */}

            <div className="grid grid-cols-2 gap-6">

              <div>

                <label className="text-sm text-zinc-300">
                  Venue
                </label>

                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>

                <label className="text-sm text-zinc-300">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            {/* PRICE + SEATS */}

            <div className="grid grid-cols-2 gap-6">

              <div>

                <label className="text-sm text-zinc-300">
                  Ticket Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>

                <label className="text-sm text-zinc-300">
                  Total Seats
                </label>

                <input
                  type="number"
                  name="totalSeats"
                  value={formData.totalSeats}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            {/* IMAGE URL */}

            <div>

              <label className="text-sm text-zinc-300">
                Image URL
              </label>

              <input
                type="text"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* EVENT DATE */}

            <div>

              <label className="text-sm text-zinc-300">
                Event Date
              </label>

              <input
                type="datetime-local"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-blue-600 py-4 text-lg font-semibold transition hover:bg-blue-500 disabled:opacity-50"
            >
              {
                loading
                  ? "Creating..."
                  : "Create Event"
              }
            </button>

          </form>
        </motion.div>
      </main>
    </div>
  );
}