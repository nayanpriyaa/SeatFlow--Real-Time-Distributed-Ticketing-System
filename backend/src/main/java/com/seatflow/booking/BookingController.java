package com.seatflow.booking;

import com.seatflow.booking.dto.CreateBookingRequest;
import com.seatflow.booking.dto.PaymentRequest;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin("*")
public class BookingController {

    private final BookingService
            bookingService;

    /*
      CREATE BOOKING
    */

    @PostMapping
    public Booking createBooking(
            @RequestBody
            CreateBookingRequest request
    ) {

        return bookingService
                .createBooking(
                        request
                );
    }

    /*
      USER BOOKINGS
    */

    @GetMapping
    public List<Booking> getBookings() {

        return bookingService
                .getUserBookings();
    }

    /*
      PAYMENT
    */

    @PostMapping("/payment")
    public Booking processPayment(
            @RequestBody
            PaymentRequest request
    ) {

        return bookingService
                .processPayment(

                        request.getBookingId(),

                        request.isSuccess()
                );
    }
}