package com.martify.Martify.controller;

import com.martify.Martify.dto.UserReportResponse;
import com.martify.Martify.entity.User;
import com.martify.Martify.repository.UserRepository;
import com.martify.Martify.service.UserReportService;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/user-reports")
@CrossOrigin("*")
public class UserReportController {

    private final UserReportService userReportService;
    private final UserRepository userRepository;

    // ✅ Constructor injection
    public UserReportController(UserReportService userReportService,
                                UserRepository userRepository) {
        this.userReportService = userReportService;
        this.userRepository = userRepository;
    }

    // ✅ Datewise
    @GetMapping("/datewise")
    public List<UserReportResponse> getDateWiseUsers() {
        return userReportService.getDateWiseUsers();
    }

    // ✅ Weekly
    @GetMapping("/weekly")
    public List<UserReportResponse> getWeeklyUsers() {
        return userReportService.getWeeklyUsers();
    }

    // ✅ Monthly
    @GetMapping("/monthly")
    public List<UserReportResponse> getMonthlyUsers() {
        return userReportService.getMonthlyUsers();
    }

    // 🔥 NEW → Date Range Filter
    @GetMapping("/range")
    public List<UserReportResponse> getUsersByRange(
            @RequestParam String start,
            @RequestParam String end
    ) {
        return userReportService.getUsersByDateRange(
                LocalDate.parse(start),
                LocalDate.parse(end)
        );
    }

    // 🔥 NEW → All Users (Full Details)
    @GetMapping("/all-users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}