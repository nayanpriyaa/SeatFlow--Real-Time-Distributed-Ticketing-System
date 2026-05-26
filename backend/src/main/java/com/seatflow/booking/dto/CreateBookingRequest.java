package com.seatflow.booking.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class CreateBookingRequest {

    private Long eventId;

    private List<Long> seatIds;
}