package com.seatflow.lock;

import lombok.RequiredArgsConstructor;

import org.springframework.data.redis.core.StringRedisTemplate;

import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class SeatLockService {

    private final StringRedisTemplate
            redisTemplate;

    public boolean lockSeat(
            Long seatId
    ) {

        String key =
                "seat_lock:" + seatId;

        Boolean success =
                redisTemplate.opsForValue()
                        .setIfAbsent(
                                key,
                                "LOCKED",
                                5,
                                TimeUnit.MINUTES
                        );

        return Boolean.TRUE.equals(
                success
        );
    }

    public void unlockSeat(
            Long seatId
    ) {

        String key =
                "seat_lock:" + seatId;

        redisTemplate.delete(key);
    }

    public boolean isSeatLocked(
            Long seatId
    ) {

        String key =
                "seat_lock:" + seatId;

        return Boolean.TRUE.equals(
                redisTemplate.hasKey(key)
        );
    }
    public boolean isLockActive(
            Long seatId
    ) {

        String key =
                "seat_lock:" + seatId;

        return Boolean.TRUE.equals(
                redisTemplate.hasKey(key)
        );
    }
}