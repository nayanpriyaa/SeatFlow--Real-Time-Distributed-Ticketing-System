import { motion } from "framer-motion";

type Props = {
  title: string;
  value: string;
  subtitle: string;
};

function StatsCard({
  title,
  value,
  subtitle,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
        {title}
      </p>

      <h2 className="mt-4 text-4xl font-semibold text-white">
        {value}
      </h2>

      <p className="mt-3 text-sm text-zinc-400">
        {subtitle}
      </p>
    </motion.div>
  );
}

export default StatsCard;