package com.seatflow.booking;

import com.seatflow.booking.dto.CreateBookingRequest;

import com.seatflow.config.AuthUtil;
import com.seatflow.event.Event;
import com.seatflow.event.EventRepository;

import com.seatflow.kafka.BookingEvent;
import com.seatflow.kafka.BookingProducer;

import com.seatflow.seat.Seat;
import com.seatflow.seat.SeatRepository;
import com.seatflow.seat.SeatStatus;

import com.seatflow.user.User;
import com.seatflow.user.UserRepository;

import com.seatflow.websocket.SeatUpdateMessage;

import lombok.RequiredArgsConstructor;

import org.springframework.messaging.simp.SimpMessagingTemplate;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository
            bookingRepository;

    private final EventRepository
            eventRepository;

    private final SeatRepository
            seatRepository;

    private final UserRepository
            userRepository;

    private final SimpMessagingTemplate
            messagingTemplate;

    private final BookingProducer
            bookingProducer;

    // CREATE BOOKING

    public Booking createBooking(
            CreateBookingRequest request
    ) {

        Event event =
                eventRepository.findById(
                        request.getEventId()
                ).orElseThrow(() ->

                        new RuntimeException(
                                "Event not found"
                        )
                );

        List<Seat> seats =
                seatRepository.findAllById(
                        request.getSeatIds()
                );

        for (Seat seat : seats) {

            if (
                    seat.getStatus()
                            != SeatStatus.LOCKED
            ) {

                throw new RuntimeException(
                        "Seat must be locked before booking"
                );
            }
        }

        User user =
                userRepository.findAll()
                        .getFirst();

        Booking booking =
                Booking.builder()
                        .event(event)
                        .user(user)
                        .seats(seats)
                        .status(
                                BookingStatus.PENDING
                        )
                        .createdAt(
                                LocalDateTime.now()
                        )
                        .build();

        return bookingRepository.save(
                booking
        );
    }

    // PAYMENT PROCESSING

    public Booking processPayment(
            Long bookingId,
            boolean success
    ) {

        Booking booking =
                bookingRepository.findById(
                        bookingId
                ).orElseThrow(() ->

                        new RuntimeException(
                                "Booking not found"
                        )
                );

        // PAYMENT FAILED

        if (!success) {

            booking.setStatus(
                    BookingStatus.CANCELLED
            );

            for (Seat seat :
                    booking.getSeats()) {

                seat.setStatus(
                        SeatStatus.AVAILABLE
                );

                seatRepository.save(
                        seat
                );

                messagingTemplate.convertAndSend(

                        "/topic/seats",

                        new SeatUpdateMessage(
                                seat.getId(),
                                seat.getStatus().name()
                        )
                );
            }

            bookingProducer.publishBookingEvent(

                    new BookingEvent(

                            booking.getId(),

                            booking.getStatus().name(),

                            "Payment Failed"
                    )
            );

            return bookingRepository.save(
                    booking
            );
        }

        // PAYMENT SUCCESS

        booking.setStatus(
                BookingStatus.CONFIRMED
        );

        for (Seat seat :
                booking.getSeats()) {

            seat.setStatus(
                    SeatStatus.BOOKED
            );

            seatRepository.save(
                    seat
            );

            messagingTemplate.convertAndSend(

                    "/topic/seats",

                    new SeatUpdateMessage(
                            seat.getId(),
                            seat.getStatus().name()
                    )
            );
        }

        bookingProducer.publishBookingEvent(

                new BookingEvent(

                        booking.getId(),

                        booking.getStatus().name(),

                        "Booking Confirmed"
                )
        );

        return bookingRepository.save(
                booking
        );
    }

    // USER BOOKINGS

    public List<Booking> getUserBookings() {

        return bookingRepository.findAll();
    }
}