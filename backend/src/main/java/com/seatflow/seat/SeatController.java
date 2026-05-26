package com.seatflow.seat;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
@RequiredArgsConstructor
@CrossOrigin("*")
public class SeatController {

    private final SeatService
            seatService;

    // GET SEATS

    @GetMapping("/{eventId}")
    public List<Seat> getSeats(
            @PathVariable Long eventId
    ) {

        return seatService.getSeatsByEvent(
                eventId
        );
    }

    // LOCK SEAT

    @PostMapping("/lock/{seatId}")
    public String lockSeat(
            @PathVariable Long seatId
    ) {

        return seatService.lockSeat(
                seatId
        );
    }
}