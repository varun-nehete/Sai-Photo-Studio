
package com.saiphoto.backend.repository;

import com.saiphoto.backend.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Integer> {

    // Get all bookings for a particular date
    List<Booking> findByBookingDate(LocalDate bookingDate);

    // Check whether the photographer is already booked
    // at the selected date and time
    boolean existsByBookingDateAndStartTime(
            LocalDate bookingDate,
            LocalTime startTime
    );

    // Check whether the time slot is booked
    // Ignore bookings with the specified status
    boolean existsByBookingDateAndStartTimeAndStatusNot(
            LocalDate bookingDate,
            LocalTime startTime,
            String status
    );
}

