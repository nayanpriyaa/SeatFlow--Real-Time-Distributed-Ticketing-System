package com.seatflow.seat;

import com.seatflow.lock.SeatLockService;

import com.seatflow.websocket.SeatUpdateMessage;

import lombok.RequiredArgsConstructor;

import org.springframework.messaging.simp.SimpMessagingTemplate;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SeatService {

    private final SeatRepository
            seatRepository;

    private final SeatLockService
            seatLockService;

    private final SimpMessagingTemplate
            messagingTemplate;

    // GET SEATS BY EVENT

    public List<Seat> getSeatsByEvent(
            Long eventId
    ) {

        return seatRepository
                .findByEventId(eventId);
    }

    // LOCK SEAT

    public String lockSeat(
            Long seatId
    ) {

        Seat seat =
                seatRepository.findById(
                        seatId
                ).orElseThrow(() ->

                        new RuntimeException(
                                "Seat not found"
                        )
                );

        if (
                seat.getStatus()
                        == SeatStatus.BOOKED
        ) {

            throw new RuntimeException(
                    "Seat already booked"
            );
        }

        if (
                seat.getStatus()
                        == SeatStatus.LOCKED
        ) {

            throw new RuntimeException(
                    "Seat already locked"
            );
        }

        boolean locked =
                seatLockService.lockSeat(
                        seatId
                );

        if (!locked) {

            throw new RuntimeException(
                    "Seat temporarily locked"
            );
        }

        seat.setStatus(
                SeatStatus.LOCKED
        );

        seatRepository.save(seat);

        // LIVE WEBSOCKET UPDATE

        messagingTemplate.convertAndSend(

                "/topic/seats",

                new SeatUpdateMessage(
                        seat.getId(),
                        seat.getStatus().name()
                )
        );

        return "Seat locked";
    }
}