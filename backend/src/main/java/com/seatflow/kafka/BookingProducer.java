package com.seatflow.kafka;

import lombok.RequiredArgsConstructor;

import org.springframework.kafka.core.KafkaTemplate;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BookingProducer {

    private final KafkaTemplate<
            String,
            BookingEvent
            > kafkaTemplate;

    public void publishBookingEvent(
            BookingEvent event
    ) {

        kafkaTemplate.send(
                "booking-events",
                event
        );

        System.out.println(
                "KAFKA EVENT SENT: "
                        + event.getMessage()
        );
    }
}