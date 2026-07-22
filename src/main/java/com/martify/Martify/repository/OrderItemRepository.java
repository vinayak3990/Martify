package com.martify.Martify.repository;

import com.martify.Martify.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    // 🔍 Get all items by order ID
    List<OrderItem> findByOrderId(Long orderId);
}