package com.martify.Martify.service.impl;

import com.martify.Martify.dto.UserReportResponse;
import com.martify.Martify.repository.UserRepository;
import com.martify.Martify.service.UserReportService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.WeekFields;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class UserReportServiceImpl implements UserReportService {

    private final UserRepository userRepository;

    public UserReportServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public List<UserReportResponse> getDateWiseUsers() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");

        Map<String, Long> data = userRepository.findAll()
                .stream()
                .filter(user -> user.getCreatedAt() != null)
                .collect(Collectors.groupingBy(
                        user -> user.getCreatedAt().toLocalDate().format(formatter),
                        Collectors.counting()
                ));

        return data.entrySet()
                .stream()
                .map(e -> new UserReportResponse(e.getKey(), e.getValue()))
                .toList();
    }

    @Override
    public List<UserReportResponse> getWeeklyUsers() {
        WeekFields weekFields = WeekFields.of(Locale.getDefault());

        Map<String, Long> data = userRepository.findAll()
                .stream()
                .filter(user -> user.getCreatedAt() != null)
                .collect(Collectors.groupingBy(
                        user -> {
                            int week = user.getCreatedAt().get(weekFields.weekOfWeekBasedYear());
                            int year = user.getCreatedAt().getYear();
                            return "Week " + week + " - " + year;
                        },
                        Collectors.counting()
                ));

        return data.entrySet()
                .stream()
                .map(e -> new UserReportResponse(e.getKey(), e.getValue()))
                .toList();
    }

    @Override
    public List<UserReportResponse> getMonthlyUsers() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMMM yyyy");

        Map<String, Long> data = userRepository.findAll()
                .stream()
                .filter(user -> user.getCreatedAt() != null)
                .collect(Collectors.groupingBy(
                        user -> user.getCreatedAt().format(formatter),
                        Collectors.counting()
                ));

        return data.entrySet()
                .stream()
                .map(e -> new UserReportResponse(e.getKey(), e.getValue()))
                .toList();
    }

    // ✅ New method for custom date range report
    @Override
    public List<UserReportResponse> getUsersByDateRange(LocalDate start, LocalDate end) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");

        Map<String, Long> data = userRepository.findAll()
                .stream()
                .filter(user -> user.getCreatedAt() != null)
                .filter(user -> {
                    LocalDate userDate = user.getCreatedAt().toLocalDate();

                    return (userDate.isEqual(start) || userDate.isAfter(start))
                            && (userDate.isEqual(end) || userDate.isBefore(end));
                })
                .collect(Collectors.groupingBy(
                        user -> user.getCreatedAt().toLocalDate().format(formatter),
                        Collectors.counting()
                ));

        return data.entrySet()
                .stream()
                .map(e -> new UserReportResponse(e.getKey(), e.getValue()))
                .toList();
    }
}