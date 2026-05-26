package com.seatflow.event.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateEventRequest {

    private String title;

    private String description;

    private String venue;

    private String city;

    private Double price;

    private Integer totalSeats;

    private String imageUrl;

    private String eventDate;
}