package com.martify.Martify.entity;

import jakarta.persistence.*;

@Entity
@Table(name="products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String name;
    private String description;
    private double price;
    private String imgurl;
    private int stock;

    // 🔥 ADD THIS
    private String category;

    public Product(){}

    public Product(String name, String description, double price, String imgurl, int stock, String category){
        this.name = name;
        this.description = description;
        this.price = price;
        this.imgurl = imgurl;
        this.stock = stock;
        this.category = category;
    }

    public long getId(){
        return id;
    }

    public String getName(){
        return name;
    }

    public void setName(String name){
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price){
        this.price = price;
    }

    public String getImgurl(){
        return imgurl;
    }

    public void setImgurl(String imgurl) {
        this.imgurl = imgurl;
    }

    public int getStock(){
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    // 🔥 CATEGORY GETTER/SETTER
    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}