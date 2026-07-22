package com.martify.Martify.service;

import com.martify.Martify.dto.SalesReportResponse;

public interface SalesReportService {

    SalesReportResponse getWeeklySalesReport();

    SalesReportResponse getMonthlySalesReport();

    SalesReportResponse getCustomReport(String startDate, String endDate);
}