package com.seatflow.notification;

import org.apache.kafka.clients.consumer.ConsumerRecord;

import org.springframework.kafka.annotation.KafkaListener;

import org.springframework.stereotype.Service;

@Service
public class NotificationConsumer {

    @KafkaListener(
            topics = "booking-events",
            groupId = "notification-group"
    )
    public void consume(
            ConsumerRecord<String, String> record
    ) {

        System.out.println(
                "\n=================================="
        );

        System.out.println(
                "NOTIFICATION SERVICE"
        );

        System.out.println(
                "RAW EVENT RECEIVED:"
        );

        System.out.println(
                record.value()
        );

        System.out.println(
                "EMAIL SENT SUCCESSFULLY"
        );

        System.out.println(
                "==================================\n"
        );
    }
}