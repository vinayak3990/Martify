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
spring.datasource.url=jdbc:mysql://localhost:3306/martify
spring.datasource.username=root
spring.datasource.password=1234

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

### 🏠 Home Page

<img width="1900" height="1079" alt="Screenshot 2026-07-31 220118" src="https://github.com/user-attachments/assets/b1b02f53-bf0c-4092-a692-e22a4580b326" />

---

### 🔐 Login Page

<img width="1919" height="1079" alt="Screenshot 2026-07-31 231110" src="https://github.com/user-attachments/assets/54bc116b-d60c-4742-99e4-fb73280bcbf2" />

---

### 🛍️ Product Listing

<img width="1899" height="1077" alt="Screenshot 2026-07-31 220148" src="https://github.com/user-attachments/assets/c75ef5a1-5aaa-43dc-9861-e30084b4a4c3" />

---

### 📦 Product Details

<img width="1896" height="1079" alt="Screenshot 2026-07-31 220202" src="https://github.com/user-attachments/assets/8f86f3a4-c496-491f-8540-f38b0986b82a" />

---

### 🛒 Shopping Cart

<img width="1892" height="1079" alt="Screenshot 2026-07-31 220548" src="https://github.com/user-attachments/assets/952dd3ad-7a89-462b-ad63-e74f0cf395be" />

---

### ❤️ Wishlist

<img width="1896" height="1079" alt="Screenshot 2026-07-31 220419" src="https://github.com/user-attachments/assets/fee84a0f-1b7a-4bd0-8574-34cac4f1b5d3" />

---

### 💳 Billing Page

<img width="1919" height="1077" alt="Screenshot 2026-07-31 220606" src="https://github.com/user-attachments/assets/6f7b9ba4-bcd4-4d3b-b785-e57a4a09dba9" />

---

### 👨‍💼 Admin Dashboard

<img width="1902" height="1072" alt="Screenshot 2026-07-31 220832" src="https://github.com/user-attachments/assets/2492fc75-90e2-417e-8a4c-7efe8f23b329" />


---

###💵 RazorPay integration

<img width="1919" height="1079" alt="Screenshot 2026-07-31 220704" src="https://github.com/user-attachments/assets/2aefd176-a832-41d5-9c8f-6f560693c836" />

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
