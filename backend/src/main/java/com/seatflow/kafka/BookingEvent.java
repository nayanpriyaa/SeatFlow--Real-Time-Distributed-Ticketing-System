package com.seatflow.kafka;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class BookingEvent {

    private Long bookingId;

    private String status;

    private String message;
}