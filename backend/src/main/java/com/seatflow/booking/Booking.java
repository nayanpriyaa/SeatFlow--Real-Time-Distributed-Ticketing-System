package com.seatflow.booking;

import com.seatflow.event.Event;
import com.seatflow.seat.Seat;
import com.seatflow.user.User;

import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "bookings")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private Event event;

    @ManyToMany
    @JoinTable(
            name = "booking_seats",
            joinColumns = @JoinColumn(
                    name = "booking_id"
            ),
            inverseJoinColumns = @JoinColumn(
                    name = "seat_id"
            )
    )
    private List<Seat> seats;

    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    private LocalDateTime createdAt;
}