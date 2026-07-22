package com.martify.Martify.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.martify.Martify.entity.Product;

public interface ProductRepository extends JpaRepository<Product,Long> {
}
