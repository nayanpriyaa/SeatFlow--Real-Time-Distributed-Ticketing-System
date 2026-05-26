package com.seatflow.websocket;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class SeatUpdateMessage {

    private Long seatId;

    private String status;
}