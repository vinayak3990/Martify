package com.martify.Martify.controller;

import com.martify.Martify.dto.SalesReportResponse;
import com.martify.Martify.service.SalesReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class SalesReportController {

    @Autowired
    private SalesReportService salesReportService;

    @GetMapping("/weekly")
    public SalesReportResponse getWeeklySalesReport() {
        return salesReportService.getWeeklySalesReport();
    }

    @GetMapping("/monthly")
    public SalesReportResponse getMonthlySalesReport() {
        return salesReportService.getMonthlySalesReport();
    }
    @GetMapping("/custom")
    public SalesReportResponse getCustomReport(
            @RequestParam String startDate,
            @RequestParam String endDate) {

        return salesReportService.getCustomReport(startDate, endDate);
    }
}