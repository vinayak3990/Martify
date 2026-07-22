package com.martify.Martify.service.impl;

import com.martify.Martify.entity.Order;
import com.martify.Martify.entity.OrderItem;
import com.martify.Martify.repository.OrderRepository;
import com.martify.Martify.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public Order placeOrder(Order order) {

        if (order.getPaymentMethod() != null) {
            if (order.getPaymentMethod().equalsIgnoreCase("COD")) {
                order.setStatus("PENDING");
                order.setPaymentId(null);
            } else {
                order.setStatus("COMPLETED");
            }
        }

        if (order.getItems() != null) {
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
            }
        }

        return orderRepository.save(order);
    }

    @Override
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public Order updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return orderRepository.save(order);
    }

    @Override
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
}