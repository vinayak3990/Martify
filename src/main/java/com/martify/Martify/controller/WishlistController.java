package com.martify.Martify.controller;

import com.martify.Martify.entity.Product;
import com.martify.Martify.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "*")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @PostMapping("/add")
    public String addToWishlist(@RequestParam Long userId, @RequestParam Long productId) {
        return wishlistService.addToWishlist(userId, productId);
    }

    @GetMapping("/{userId}")
    public List<Product> getWishlistByUserId(@PathVariable Long userId) {
        return wishlistService.getWishlistByUserId(userId);
    }

    @DeleteMapping("/remove")
    public String removeFromWishlist(@RequestParam Long userId, @RequestParam Long productId) {
        return wishlistService.removeFromWishlist(userId, productId);
    }

    @GetMapping("/check")
    public boolean isProductInWishlist(@RequestParam Long userId, @RequestParam Long productId) {
        return wishlistService.isProductInWishlist(userId, productId);
    }
}