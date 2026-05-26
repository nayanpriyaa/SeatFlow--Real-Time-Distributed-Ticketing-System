import { motion } from "framer-motion";

type Props = {
  title: string;
  venue: string;
  date: string;
  image: string;
};

function EventCard({
  title,
  venue,
  date,
  image,
}: Props) {

  return (

    <motion.div

      whileHover={{
        y: -6,
      }}

      transition={{
        duration: 0.2,
      }}

      className="group overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950"
    >

      {/* IMAGE */}
      <div className="overflow-hidden">

        <img
          src={image}
          alt={title}
          className="h-[320px] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6">

        <p className="text-sm text-zinc-500">
          {date}
        </p>

        <h3 className="mt-3 text-2xl font-semibold leading-tight text-white">

          {title}

        </h3>

        <p className="mt-2 text-zinc-400">
          {venue}
        </p>

        <button className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200">

          View Event

        </button>
      </div>
    </motion.div>
  );
}

export default EventCard;