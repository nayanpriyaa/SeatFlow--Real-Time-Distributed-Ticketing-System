package com.seatflow.lock;

import com.seatflow.seat.Seat;
import com.seatflow.seat.SeatRepository;
import com.seatflow.seat.SeatStatus;

import com.seatflow.websocket.SeatUpdateMessage;

import lombok.RequiredArgsConstructor;

import org.springframework.messaging.simp.SimpMessagingTemplate;

import org.springframework.scheduling.annotation.Scheduled;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SeatLockCleanupService {

    private final SeatRepository
            seatRepository;

    private final SeatLockService
            seatLockService;

    private final SimpMessagingTemplate
            messagingTemplate;

    @Scheduled(fixedRate = 30000)
    public void cleanupExpiredLocks() {

        List<Seat> lockedSeats =
                seatRepository.findAll()
                        .stream()
                        .filter(seat ->

                                seat.getStatus()
                                        == SeatStatus.LOCKED
                        )
                        .toList();

        for (Seat seat : lockedSeats) {

            boolean active =
                    seatLockService.isLockActive(
                            seat.getId()
                    );

            if (!active) {

                seat.setStatus(
                        SeatStatus.AVAILABLE
                );

                seatRepository.save(
                        seat
                );

                // LIVE UPDATE

                messagingTemplate.convertAndSend(

                        "/topic/seats",

                        new SeatUpdateMessage(
                                seat.getId(),
                                seat.getStatus().name()
                        )
                );

                System.out.println(
                        "Unlocked expired seat: "
                                + seat.getSeatNumber()
                );
            }
        }
    }
}