package com.martify.Martify.dto;

public class UserReportResponse {

    private String period;
    private long totalUsers;

    public UserReportResponse(String period, long totalUsers) {
        this.period = period;
        this.totalUsers = totalUsers;
    }

    public String getPeriod() {
        return period;
    }

    public long getTotalUsers() {
        return totalUsers;
    }
}