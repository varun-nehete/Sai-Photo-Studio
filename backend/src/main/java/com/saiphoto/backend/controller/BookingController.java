
package com.saiphoto.backend.controller;

import com.saiphoto.backend.model.Booking;
import com.saiphoto.backend.repository.BookingRepository;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingRepository bookingRepository;

    public BookingController(
            BookingRepository bookingRepository
    ) {
        this.bookingRepository = bookingRepository;
    }

    // ================= CREATE BOOKING =================

    @PostMapping
    public Booking createBooking(
            @RequestBody Booking booking
    ) {

        // Check if photographer is already busy
        // Ignore bookings that have been cancelled

        boolean alreadyBooked =
                bookingRepository
                        .existsByBookingDateAndStartTimeAndStatusNot(
                                booking.getBookingDate(),
                                booking.getStartTime(),
                                "CANCELLED"
                        );

        if (alreadyBooked) {

            throw new ResponseStatucdsException(
                    HttpStatus.CONFLICT,
                    "This time slot is already booked."
            );
        }

        // Set default booking type if not provided

        if (booking.getBookingType() == null ||
                booking.getBookingType().trim().isEmpty()) {
            booking.setBookingType("ONLINE");
        }

        // Set default booking status if not provided

        if (booking.getStatus() == null ||
                booking.getStatus().trim().isEmpty()) {
            booking.setStatus("BOOKED");
        }

        // Save booking

        return bookingRepository.save(booking);
    }

    // ================= GET ALL BOOKINGS =================

    @GetMapping
    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }

    // ================= CANCEL BOOKING =================

    @PutMapping("/{id}/cancel")
    public Booking cancelBooking(
            @PathVariable int id
    ) {

        Booking booking =
                bookingRepository.findById(id)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Booking not found."
                                )
                        );

        // Change booking status

        booking.setStatus("CANCELLED");

        // Save updated booking

        return bookingRepository.save(booking);
    }

    // ================= CHECK AVAILABILITY =================

    @GetMapping("/availability")
    public List<Map<String, String>> getAvailability(
            @RequestParam String service,
            @RequestParam String date
    ) {

        LocalDate bookingDate =
                LocalDate.parse(date);

        // Get all bookings on this date

        List<Booking> bookings =
                bookingRepository.findByBookingDate(
                        bookingDate
                );

        // Store times that are already occupied

        Set<LocalTime> bookedTimes =
                new HashSet<>();

        for (Booking booking : bookings) {

            // Cancelled bookings should not block the slot

            if (
                    booking.getStartTime() != null &&
                    !"CANCELLED".equalsIgnoreCase(
                            booking.getStatus()
                    )
            ) {

                bookedTimes.add(
                        booking.getStartTime()
                );
            }
        }

        // Generate same 12 hourly slots
        // for every service

        List<Map<String, String>> slots =
                generateSlots();

        // Mark occupied slots as Booked

        for (Map<String, String> slot : slots) {

            LocalTime start =
                    LocalTime.parse(
                            slot.get("start")
                    );

            if (bookedTimes.contains(start)) {

                slot.put(
                        "status",
                        "Booked"
                );

            } else {

                slot.put(
                        "status",
                        "Available"
                );
            }
        }

        return slots;
    }

    // ================= GENERATE 12 HOURLY SLOTS =================

    private List<Map<String, String>> generateSlots() {

        List<Map<String, String>> slots =
                new ArrayList<>();

        LocalTime current =
                LocalTime.of(10, 0);

        LocalTime closing =
                LocalTime.of(22, 0);

        while (current.isBefore(closing)) {

            LocalTime end =
                    current.plusHours(1);

            Map<String, String> slot =
                    new HashMap<>();

            slot.put(
                    "start",
                    current.toString()
            );

            slot.put(
                    "end",
                    end.toString()
            );

            slot.put(
                    "time",
                    String.format(
                            "%02d:%02d - %02d:%02d",
                            current.getHour(),
                            current.getMinute(),
                            end.getHour(),
                            end.getMinute()
                    )
            );

            slots.add(slot);

            current = end;
        }

        return slots;
    }
}

