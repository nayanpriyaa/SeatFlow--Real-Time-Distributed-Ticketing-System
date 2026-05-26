package com.seatflow.event;

import com.seatflow.event.dto.CreateEventRequest;
import com.seatflow.user.User;
import com.seatflow.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.seatflow.seat.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;
    private final SeatRepository seatRepository;


    private final UserRepository userRepository;

    public Event createEvent(
            CreateEventRequest request
    ) {

        User organizer =
                userRepository.findAll().getFirst();

        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .venue(request.getVenue())
                .city(request.getCity())
                .price(request.getPrice())
                .totalSeats(request.getTotalSeats())
                .availableSeats(
                        request.getTotalSeats()
                )
                .imageUrl(request.getImageUrl())
                .eventDate(
                        LocalDateTime.parse(
                                request.getEventDate(),
                                DateTimeFormatter.ISO_DATE_TIME
                        )
                )
                .createdAt(LocalDateTime.now())
                .organizer(organizer)
                .build();

        Event savedEvent =
                eventRepository.save(event);

        generateSeats(savedEvent);

        return savedEvent;
    }

    private void generateSeats(
            Event event
    ) {

        int totalSeats =
                event.getTotalSeats();

        int columns = 10;

        int rows =
                (int) Math.ceil(
                        (double) totalSeats / columns
                );

        for (int row = 1; row <= rows; row++) {

            for (
                    int col = 1;
                    col <= columns;
                    col++
            ) {

                int seatIndex =
                        (row - 1) * columns + col;

                if (seatIndex > totalSeats) {
                    break;
                }

                String seatNumber =
                        (char) ('A' + row - 1)
                                + String.valueOf(col);

                Seat seat = Seat.builder()
                        .seatNumber(seatNumber)
                        .rowNumber(row)
                        .columnNumber(col)
                        .status(
                                SeatStatus.AVAILABLE
                        )
                        .event(event)
                        .build();

                seatRepository.save(seat);
            }
        }
    }
    public void deleteEvent(
            Long id
    ) {

        Event event =
                eventRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Event not found"
                                )
                        );

        seatRepository.deleteAll(
                seatRepository.findByEvent(event)
        );

        eventRepository.delete(event);
    }

    public Event updateEvent(
            Long id,
            CreateEventRequest request
    ) {

        Event event =
                eventRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Event not found"
                                )
                        );

        event.setTitle(
                request.getTitle()
        );

        event.setDescription(
                request.getDescription()
        );

        event.setVenue(
                request.getVenue()
        );

        event.setCity(
                request.getCity()
        );

        event.setPrice(
                request.getPrice()
        );

        event.setImageUrl(
                request.getImageUrl()
        );

        event.setEventDate(
                LocalDateTime.parse(
                        request.getEventDate(),
                        DateTimeFormatter.ISO_DATE_TIME
                )
        );

        return eventRepository.save(event);
    }
    public Event getEventById(Long id) {

        return eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found")
                );
    }

    public List<Event> getAllEvents() {

        return eventRepository.findAll();
    }
}