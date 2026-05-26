function HeroBanner() {

  return (

    <section className="relative h-[78vh] overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
        alt="Concert"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full items-end px-10 pb-20">

        <div className="max-w-2xl">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-300">
            Live Tonight
          </p>

          <h1 className="text-7xl font-bold leading-none tracking-tight">
            Coldplay
            World Tour
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
            Experience live events with
            real-time seat booking,
            instant reservations,
            and immersive discovery.
          </p>

          <div className="mt-8 flex gap-4">

            <button className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:bg-zinc-200">
              Book Now
            </button>

            <button className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-medium backdrop-blur-sm transition hover:bg-white/20">
              Explore Events
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;