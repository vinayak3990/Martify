package com.martify.Martify.controller;

import com.martify.Martify.entity.Product;
import com.martify.Martify.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")
public class ProductController {

    private final ProductService productService;

    // Constructor Injection
    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // ✅ Add Product
    @PostMapping("/add")
    public Product addProduct(@RequestBody Product product) {

        // 🔥 Debug prints
        System.out.println("===== PRODUCT RECEIVED =====");
        System.out.println("Name: " + product.getName());
        System.out.println("Description: " + product.getDescription());
        System.out.println("Price: " + product.getPrice());
        System.out.println("Stock: " + product.getStock());
        System.out.println("ImgUrl: " + product.getImgurl());
        System.out.println("Category: " + product.getCategory());

        Product savedProduct = productService.addProduct(product);

        System.out.println("===== PRODUCT SAVED =====");
        System.out.println("Saved ID: " + savedProduct.getId());

        return savedProduct;
    }

    // ✅ Get All Products
    @GetMapping("/all")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // ✅ Get Product By ID
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // ✅ Update Product
    @PutMapping("/update/{id}")
    public Product updateProduct(@PathVariable Long id,
                                 @RequestBody Product product) {
        return productService.updateProduct(id, product);
    }

    // ✅ Delete Product
    @DeleteMapping("/delete/{id}")
    public String deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return "Product deleted successfully";
    }
}