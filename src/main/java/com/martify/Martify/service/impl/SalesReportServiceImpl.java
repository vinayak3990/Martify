package com.martify.Martify.service.impl;

import com.martify.Martify.dto.SalesReportResponse;
import com.martify.Martify.entity.Order;
import com.martify.Martify.repository.OrderRepository;
import com.martify.Martify.service.SalesReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class SalesReportServiceImpl implements SalesReportService {

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public SalesReportResponse getWeeklySalesReport() {
        LocalDateTime endDate = LocalDateTime.now();
        LocalDateTime startDate = endDate.minusDays(7);

        List<Order> orders = orderRepository.findByCreatedAtBetween(startDate, endDate);

        double totalRevenue = 0;
        for (Order order : orders) {
            if (order.getTotalAmount() != null) {
                totalRevenue += order.getTotalAmount();
            }
        }

        SalesReportResponse response = new SalesReportResponse();
        response.setStartDate(startDate);
        response.setEndDate(endDate);
        response.setTotalOrders(orders.size());
        response.setTotalRevenue(totalRevenue);
        response.setOrders(orders);

        return response;
    }

    @Override
    public SalesReportResponse getMonthlySalesReport() {
        LocalDateTime startDate = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        LocalDateTime endDate = LocalDateTime.now();

        List<Order> orders = orderRepository.findByCreatedAtBetween(startDate, endDate);

        double totalRevenue = 0;
        for (Order order : orders) {
            if (order.getTotalAmount() != null) {
                totalRevenue += order.getTotalAmount();
            }
        }

        SalesReportResponse response = new SalesReportResponse();
        response.setStartDate(startDate);
        response.setEndDate(endDate);
        response.setTotalOrders(orders.size());
        response.setTotalRevenue(totalRevenue);
        response.setOrders(orders);

        return response;
    }
    @Override
    public SalesReportResponse getCustomReport(String startDate, String endDate) {

        LocalDateTime start = LocalDate.parse(startDate).atStartOfDay();
        LocalDateTime end = LocalDate.parse(endDate).atTime(23, 59, 59);

        List<Order> orders = orderRepository.findByCreatedAtBetween(start, end);

        double totalRevenue = 0;
        for (Order order : orders) {
            if (order.getTotalAmount() != null) {
                totalRevenue += order.getTotalAmount();
            }
        }

        SalesReportResponse response = new SalesReportResponse();
        response.setStartDate(start);
        response.setEndDate(end);
        response.setTotalOrders(orders.size());
        response.setTotalRevenue(totalRevenue);
        response.setOrders(orders);

        return response;
    }
}