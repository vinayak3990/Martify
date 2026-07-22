package com.martify.Martify.service;

import com.martify.Martify.dto.UserReportResponse;

import java.time.LocalDate;
import java.util.List;

public interface UserReportService {

    List<UserReportResponse> getDateWiseUsers();

    List<UserReportResponse> getWeeklyUsers();

    List<UserReportResponse> getMonthlyUsers();

    // 🔥 NEW METHOD (IMPORTANT)
    List<UserReportResponse> getUsersByDateRange(LocalDate start, LocalDate end);
}