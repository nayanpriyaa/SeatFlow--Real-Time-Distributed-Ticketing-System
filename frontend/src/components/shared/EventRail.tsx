import EventCard from "./EventCard";

type EventType = {
  title: string;
  venue: string;
  date: string;
  image: string;
};

type Props = {
  events: EventType[];
};

function EventRail({
  events,
}: Props) {

  return (

    <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">

      {events.map((event, index) => (

        <div
          key={index}
          className="min-w-[320px]"
        >

          <EventCard
            title={event.title}
            venue={event.venue}
            date={event.date}
            image={event.image}
          />
        </div>
      ))}
    </div>
  );
}

export default EventRail;