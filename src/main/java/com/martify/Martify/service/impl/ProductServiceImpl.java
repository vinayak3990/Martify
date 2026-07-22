package com.martify.Martify.service.impl;

import com.martify.Martify.entity.Product;
import com.martify.Martify.repository.ProductRepository;
import com.martify.Martify.service.ProductService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    // Constructor
    public ProductServiceImpl(ProductRepository productRepository){
        this.productRepository = productRepository;
    }

    // ✅ Add Product
    @Override
    public Product addProduct(Product product){
        return productRepository.save(product);
    }

    // ✅ Get All Products
    @Override
    public List<Product> getAllProducts(){
        return productRepository.findAll();
    }

    // ✅ Get Product By ID
    @Override
    public Product getProductById(Long id){
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    // ✅ Update Product
    @Override
    public Product updateProduct(Long id, Product updatedProduct){

        Product existingProduct = getProductById(id);

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setImgurl(updatedProduct.getImgurl());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setStock(updatedProduct.getStock());

        return productRepository.save(existingProduct);
    }

    // ✅ Delete Product
    @Override
    public void deleteProduct(Long id){
        Product product = getProductById(id);
        productRepository.delete(product);
    }
}