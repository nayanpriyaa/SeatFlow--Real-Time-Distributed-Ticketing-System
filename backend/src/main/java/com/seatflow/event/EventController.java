package com.seatflow.event;

import com.seatflow.event.dto.CreateEventRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
@CrossOrigin("*")
public class EventController {

    private final EventService eventService;

    @PostMapping
    public Event createEvent(
            @RequestBody CreateEventRequest request
    ) {

        return eventService.createEvent(
                request
        );
    }
    @GetMapping("/{id}")
    public Event getEventById(
            @PathVariable Long id
    ) {

        return eventService.getEventById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteEvent(
            @PathVariable Long id
    ) {

        eventService.deleteEvent(id);

        return "Event deleted";
    }
    @PutMapping("/{id}")
    public Event updateEvent(
            @PathVariable Long id,
            @RequestBody CreateEventRequest request
    ) {

        return eventService.updateEvent(
                id,
                request
        );
    }

    @GetMapping
    public List<Event> getAllEvents() {

        return eventService.getAllEvents();
    }
}