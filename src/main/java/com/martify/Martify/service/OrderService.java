package com.martify.Martify.service;

import com.martify.Martify.entity.Order;
import java.util.List;

public interface OrderService {
    Order placeOrder(Order order);
    List<Order> getAllOrders();
    Order updateOrderStatus(Long id, String status);
    Order getOrderById(Long id);
}