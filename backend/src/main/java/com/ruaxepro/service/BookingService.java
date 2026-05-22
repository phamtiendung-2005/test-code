package com.ruaxepro.service;

import com.ruaxepro.model.Booking;
import com.ruaxepro.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    /**
     * Get all bookings
     */
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
    
    /**
     * Get booking by ID
     */
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }
    
    /**
     * Create new booking
     */
    public Booking createBooking(Booking booking) {
        if (booking.getStatus() == null) {
            booking.setStatus("pending");
        }
        return bookingRepository.save(booking);
    }
    
    /**
     * Update existing booking
     */
    public Optional<Booking> updateBooking(Long id, Booking bookingDetails) {
        Optional<Booking> existingBooking = bookingRepository.findById(id);
        
        if (existingBooking.isPresent()) {
            Booking booking = existingBooking.get();
            
            if (bookingDetails.getName() != null) {
                booking.setName(bookingDetails.getName());
            }
            if (bookingDetails.getPhone() != null) {
                booking.setPhone(bookingDetails.getPhone());
            }
            if (bookingDetails.getEmail() != null) {
                booking.setEmail(bookingDetails.getEmail());
            }
            if (bookingDetails.getCarType() != null) {
                booking.setCarType(bookingDetails.getCarType());
            }
            if (bookingDetails.getDate() != null) {
                booking.setDate(bookingDetails.getDate());
            }
            if (bookingDetails.getTime() != null) {
                booking.setTime(bookingDetails.getTime());
            }
            if (bookingDetails.getService() != null) {
                booking.setService(bookingDetails.getService());
            }
            if (bookingDetails.getMessage() != null) {
                booking.setMessage(bookingDetails.getMessage());
            }
            if (bookingDetails.getStatus() != null) {
                booking.setStatus(bookingDetails.getStatus());
            }
            
            return Optional.of(bookingRepository.save(booking));
        }
        
        return Optional.empty();
    }
    
    /**
     * Delete booking by ID
     */
    public boolean deleteBooking(Long id) {
        if (bookingRepository.existsById(id)) {
            bookingRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    /**
     * Delete all bookings
     */
    public void deleteAllBookings() {
        bookingRepository.deleteAll();
    }
}
