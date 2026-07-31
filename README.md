# 🛒 Martify

A full-stack **Grocery E-Commerce Web Application** built using **Spring Boot**, **Java**, **MySQL**, **HTML**, **CSS**, and **JavaScript**. Martify enables users to browse groceries, manage their cart and wishlist, place orders, and make online payments, while providing administrators with a comprehensive dashboard to manage products, users, and orders.

---

## 🚀 Features

### 👤 Customer Features

- User Registration & Login
- Browse Products by Category
- Search Products
- Add to Cart
- Wishlist Management
- Secure Checkout
- Razorpay Payment Integration
- Cash on Delivery (COD)
- Order History
- Contact Us
- Feedback System

### 👨‍💼 Admin Features

- Admin Dashboard
- Add, Update & Delete Products
- Manage Customer Orders
- Manage Users
- View Sales Reports
- View User Reports

---

## 🛠️ Tech Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA (Hibernate)
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript

### Database
- MySQL

### Payment Gateway
- Razorpay (Test Mode)

### Development Tools
- IntelliJ IDEA
- Git
- GitHub
- Postman

---

## 📂 Project Structure

```text
Martify
│
├── src
│   ├── main
│   │   ├── java
│   │   │   ├── controller
│   │   │   ├── service
│   │   │   ├── repository
│   │   │   ├── entity
│   │   │   ├── dto
│   │   │   └── config
│   │   └── resources
│   │       ├── static
│   │       ├── templates
│   │       └── application.properties
│
├── pom.xml
├── mvnw
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/vinayak3990/Martify.git
```

### 2️⃣ Open the Project

Open the project in **IntelliJ IDEA** or any Java IDE and import it as a **Maven Project**.

### 3️⃣ Configure MySQL

Create a MySQL database.

Update your `application.properties` file:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_database
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

### 4️⃣ Run the Application

Run

```
MartifyApplication.java
```

The application will start at

```
http://localhost:8080
```

---

## 💳 Payment

Martify integrates **Razorpay Test Mode** for online payments.

Supported payment methods:

- Razorpay
- Cash on Delivery (COD)

---

## 📸 Application Screenshots

Add screenshots of the following pages:

| Page | Screenshot |
|------|------------|
| Home Page | *(Add Image)* |
| Login Page | *(Add Image)* |
| Product Listing | *(Add Image)* |
| Product Details | *(Add Image)* |
| Shopping Cart | *(Add Image)* |
| Wishlist | *(Add Image)* |
| Billing Page | *(Add Image)* |
| Order History | *(Add Image)* |
| Admin Dashboard | *(Add Image)* |

---

## 🔮 Future Enhancements

- JWT Authentication
- Email Verification
- Product Image Upload
- AI Product Recommendation
- Inventory Management
- Coupons & Discount System
- Order Tracking
- Responsive Mobile Design
- Admin Analytics Dashboard

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

## 👨‍💻 Author

### Vinayak Maskar

- GitHub: https://github.com/vinayak3990

---

## 📜 License

This project is developed for educational and learning purposes.

---

## ⭐ Show Your Support

If you found this project useful, please consider giving it a **⭐ Star** on GitHub.

It helps others discover the project and motivates us to continue improving it.

---

### Made with ❤️ using Java, Spring Boot & MySQL
