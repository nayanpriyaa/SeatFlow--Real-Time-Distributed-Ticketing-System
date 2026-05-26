function LiveTicker() {

  return (

    <div className="flex items-center gap-3 overflow-hidden rounded-full border border-zinc-800 bg-zinc-950 px-6 py-4 text-sm text-zinc-300">

      <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

      <p>
        18 seats booked in the last minute •
        Coldplay Mumbai trending now •
        Tech Summit almost sold out
      </p>
    </div>
  );
}

export default LiveTicker;