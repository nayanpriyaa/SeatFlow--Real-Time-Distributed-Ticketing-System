import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  title?: string;
  subtitle: string;
};

function AuthLayout({
  children,
  title,
  subtitle,
}: Props) {
  return (
    <div className="grid min-h-screen overflow-hidden lg:grid-cols-2">
      {/* LEFT SIDE */}
      <div className="relative hidden overflow-hidden border-r border-zinc-800 bg-zinc-950 lg:flex">
        {/* LIGHTING */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.14),transparent_40%)]" />

        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:42px_42px]" />

        {/* CONTENT */}
        <div className="relative z-10 flex w-full items-center justify-center px-14 py-10">
          <div className="w-full max-w-lg">
            {/* BRAND */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
            </motion.div>

            {/* STATS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-12 space-y-5"
            >
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 backdrop-blur">
                <p className="text-sm uppercase tracking-wide text-zinc-500">
                  Live Bookings
                </p>

                <h2 className="mt-2 text-4xl font-bold text-white">
                  24,892
                </h2>
              </div>

              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 backdrop-blur">
                <p className="text-sm uppercase tracking-wide text-zinc-500">
                  Events Hosted
                </p>

                <h2 className="mt-2 text-4xl font-bold text-white">
                  1,240
                </h2>
              </div>
            </motion.div>

            {/* EVENT CARD */}
            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="mt-6 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/80 shadow-2xl backdrop-blur"
            >
              <img
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
                alt="Concert"
                className="h-32 w-full object-cover"
              />

              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-blue-500">
                  LIVE NOW
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Arctic Beats Festival
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  2,483 seats booked in the last hour.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center bg-zinc-950 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          {/* STATIC TITLE */}
          {title && (
            <div className="mb-8">
              <h2 className="text-5xl font-bold tracking-tight text-white">
                {title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                {subtitle}
              </p>
            </div>
          )}

          {/* DYNAMIC TITLE VERSION */}
          {!title && (
            <p className="mb-6 text-base leading-relaxed text-zinc-400">
              {subtitle}
            </p>
          )}

          {children}
        </motion.div>
      </div>
    </div>
  );
}

export default AuthLayout;