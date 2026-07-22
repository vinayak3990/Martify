package com.martify.Martify.service.impl;

import com.martify.Martify.entity.Product;
import com.martify.Martify.entity.Wishlist;
import com.martify.Martify.repository.ProductRepository;
import com.martify.Martify.repository.WishlistRepository;
import com.martify.Martify.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class WishlistServiceImpl implements WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public String addToWishlist(Long userId, Long productId) {
        Optional<Wishlist> existingWishlist =
                wishlistRepository.findByUserIdAndProductId(userId, productId);

        if (existingWishlist.isPresent()) {
            return "Product already exists in wishlist";
        }

        Wishlist wishlist = new Wishlist();
        wishlist.setUserId(userId);
        wishlist.setProductId(productId);

        wishlistRepository.save(wishlist);
        return "Product added to wishlist successfully";
    }

    @Override
    public List<Product> getWishlistByUserId(Long userId) {
        List<Wishlist> wishlistItems = wishlistRepository.findByUserId(userId);
        List<Product> products = new ArrayList<>();

        for (Wishlist item : wishlistItems) {
            Optional<Product> product = productRepository.findById(item.getProductId());
            product.ifPresent(products::add);
        }

        return products;
    }

    @Override
    public String removeFromWishlist(Long userId, Long productId) {
        Optional<Wishlist> existingWishlist =
                wishlistRepository.findByUserIdAndProductId(userId, productId);

        if (existingWishlist.isEmpty()) {
            return "Product not found in wishlist";
        }

        wishlistRepository.delete(existingWishlist.get());
        return "Product removed from wishlist successfully";
    }

    @Override
    public boolean isProductInWishlist(Long userId, Long productId) {
        Optional<Wishlist> existingWishlist =
                wishlistRepository.findByUserIdAndProductId(userId, productId);

        return existingWishlist.isPresent();
    }
}