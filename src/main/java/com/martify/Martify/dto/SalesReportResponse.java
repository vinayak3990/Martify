package com.martify.Martify.dto;

import com.martify.Martify.entity.Order;
import java.time.LocalDateTime;
import java.util.List;

public class SalesReportResponse {

    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private int totalOrders;
    private double totalRevenue;
    private List<Order> orders;

    public SalesReportResponse() {
    }

    public SalesReportResponse(LocalDateTime startDate, LocalDateTime endDate, int totalOrders, double totalRevenue, List<Order> orders) {
        this.startDate = startDate;
        this.endDate = endDate;
        this.totalOrders = totalOrders;
        this.totalRevenue = totalRevenue;
        this.orders = orders;
    }

    public LocalDateTime getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDateTime startDate) {
        this.startDate = startDate;
    }

    public LocalDateTime getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDateTime endDate) {
        this.endDate = endDate;
    }

    public int getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(int totalOrders) {
        this.totalOrders = totalOrders;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public List<Order> getOrders() {
        return orders;
    }

    public void setOrders(List<Order> orders) {
        this.orders = orders;
    }
}