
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
public class BookingController {

    private final BookingRepository bookingRepository;

    public BookingController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // CREATE ONLINE BOOKING - PUBLIC
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        return saveBooking(booking, "ONLINE");
    }

    // CREATE OFFLINE BOOKING - ADMIN ONLY
    @PostMapping("/offline")
    public Booking createOfflineBooking(@RequestBody Booking booking) {
        return saveBooking(booking, "OFFLINE");
    }

    // COMMON BOOKING VALIDATION AND SAVING
    private Booking saveBooking(Booking booking, String bookingType) {

        // Validate customer name
        String name = booking.getName();

        if (name == null ||
                !name.trim().matches("[A-Za-z]+([ '-][A-Za-z]+)*")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Enter a valid customer name."
            );
        }

        booking.setName(name.trim());

        // Validate phone number
        String phone = booking.getPhone();

        if (phone == null || !phone.matches("[0-9]{10}")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Phone number must contain exactly 10 digits."
            );
        }

        // Validate required booking details
        if (booking.getService() == null ||
                booking.getService().trim().isEmpty() ||
                booking.getBookingDate() == null ||
                booking.getStartTime() == null ||
                booking.getEndTime() == null ||
                booking.getTimeSlot() == null ||
                booking.getTimeSlot().trim().isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please provide all required booking details."
            );
        }

        // Prevent past dates
        if (booking.getBookingDate().isBefore(LocalDate.now())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Booking date cannot be in the past."
            );
        }

        // Check duplicate booking
        boolean alreadyBooked =
                bookingRepository.existsByBookingDateAndStartTimeAndStatusNot(
                        booking.getBookingDate(),
                        booking.getStartTime(),
                        "CANCELLED"
                );

        if (alreadyBooked) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This time slot is already booked."
            );
        }

        // Set booking type on the server
        booking.setBookingType(bookingType);

        // Set booking status on the server
        booking.setStatus("BOOKED");

        return bookingRepository.save(booking);
    }

    // GET ALL BOOKINGS - ADMIN ONLY
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // CANCEL BOOKING - ADMIN ONLY
    @PutMapping("/{id}/cancel")
    public Booking cancelBooking(@PathVariable int id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found."
                ));

        booking.setStatus("CANCELLED");

        return bookingRepository.save(booking);
    }

    // CHECK AVAILABILITY - PUBLIC
    @GetMapping("/availability")
    public List<Map<String, String>> getAvailability(
            @RequestParam String service,
            @RequestParam String date) {

        LocalDate bookingDate;

        try {
            bookingDate = LocalDate.parse(date);
        } catch (Exception e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please provide a valid date."
            );
        }

        List<Booking> bookings =
                bookingRepository.findByBookingDate(bookingDate);

        Set<LocalTime> bookedTimes = new HashSet<>();

        for (Booking booking : bookings) {
            if (booking.getStartTime() != null &&
                    !"CANCELLED".equalsIgnoreCase(booking.getStatus())) {

                bookedTimes.add(booking.getStartTime());
            }
        }

        List<Map<String, String>> slots = generateSlots();

        for (Map<String, String> slot : slots) {
            LocalTime start = LocalTime.parse(slot.get("start"));

            if (bookedTimes.contains(start)) {
                slot.put("status", "Booked");
            } else {
                slot.put("status", "Available");
            }
        }

        return slots;
    }

    // GENERATE HOURLY SLOTS FROM 10 AM TO 10 PM
    private List<Map<String, String>> generateSlots() {

        List<Map<String, String>> slots = new ArrayList<>();

        LocalTime current = LocalTime.of(10, 0);
        LocalTime closing = LocalTime.of(22, 0);

        while (current.isBefore(closing)) {

            LocalTime end = current.plusHours(1);

            Map<String, String> slot = new HashMap<>();

            slot.put("start", current.toString());
            slot.put("end", end.toString());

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
