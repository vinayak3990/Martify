package com.martify.Martify.service;

import java.util.List;
import java.util.Map;

public interface CartService {

    String addToCart(Long userId, Long productId, int quantity);

    List<Map<String, Object>> getCartByUserId(Long userId);

    String updateCartQuantity(Long userId, Long productId, int quantity);

    String removeFromCart(Long userId, Long productId);
}