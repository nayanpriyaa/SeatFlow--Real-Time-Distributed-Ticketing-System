package com.seatflow.kafka;

import org.springframework.kafka.annotation.KafkaListener;

import org.springframework.stereotype.Service;

@Service
public class BookingConsumer {

    @KafkaListener(
            topics = "booking-events",
            groupId = "seatflow-group"
    )
    public void consume(
            BookingEvent event
    ) {

        System.out.println(
                "EVENT RECEIVED: "
                        + event.getMessage()
        );
    }
}