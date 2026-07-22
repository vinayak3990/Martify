package com.martify.Martify.service.impl;

import com.martify.Martify.entity.Cart;
import com.martify.Martify.entity.Product;
import com.martify.Martify.repository.CartRepository;
import com.martify.Martify.repository.ProductRepository;
import com.martify.Martify.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public String addToCart(Long userId, Long productId, int quantity) {
        Optional<Cart> existingCart = cartRepository.findByUserIdAndProductId(userId, productId);

        if (existingCart.isPresent()) {
            Cart cart = existingCart.get();
            cart.setQuantity(cart.getQuantity() + quantity);
            cartRepository.save(cart);
            return "Product quantity updated in cart";
        }

        Cart cart = new Cart();
        cart.setUserId(userId);
        cart.setProductId(productId);
        cart.setQuantity(quantity);

        cartRepository.save(cart);
        return "Product added to cart successfully";
    }

    @Override
    public List<Map<String, Object>> getCartByUserId(Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        List<Map<String, Object>> result = new ArrayList<>();

        for (Cart item : cartItems) {
            Optional<Product> optionalProduct = productRepository.findById(item.getProductId());

            if (optionalProduct.isPresent()) {
                Product product = optionalProduct.get();

                Map<String, Object> cartData = new HashMap<>();
                cartData.put("id", product.getId());
                cartData.put("name", product.getName());
                cartData.put("description", product.getDescription());
                cartData.put("price", product.getPrice());
                cartData.put("stock", product.getStock());
                cartData.put("imgurl", product.getImgurl());
                cartData.put("category", product.getCategory());
                cartData.put("quantity", item.getQuantity());

                result.add(cartData);
            }
        }

        return result;
    }

    @Override
    public String updateCartQuantity(Long userId, Long productId, int quantity) {
        Optional<Cart> existingCart = cartRepository.findByUserIdAndProductId(userId, productId);

        if (existingCart.isEmpty()) {
            return "Product not found in cart";
        }

        Cart cart = existingCart.get();
        cart.setQuantity(quantity);
        cartRepository.save(cart);

        return "Cart quantity updated successfully";
    }

    @Override
    public String removeFromCart(Long userId, Long productId) {
        Optional<Cart> existingCart = cartRepository.findByUserIdAndProductId(userId, productId);

        if (existingCart.isEmpty()) {
            return "Product not found in cart";
        }

        cartRepository.delete(existingCart.get());
        return "Product removed from cart successfully";
    }
}