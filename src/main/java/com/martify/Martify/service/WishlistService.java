package com.martify.Martify.service;

import com.martify.Martify.entity.Product;
import java.util.List;

public interface WishlistService {

    String addToWishlist(Long userId, Long productId);

    List<Product> getWishlistByUserId(Long userId);

    String removeFromWishlist(Long userId, Long productId);

    boolean isProductInWishlist(Long userId, Long productId);
}