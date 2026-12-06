# 🍽️ DineFlow — Smart Restaurant Ordering & Delivery Management System

DineFlow is a complete restaurant ecosystem that digitizes food ordering, inventory management, delivery management, 
and restaurant analytics through three integrated applications and a centralized backend.

---

## 🌐 Live Demo

### Admin Dashboard
 link: https://dineflow-restaurant-git-main-maheshas-projects-71c3e9a6.vercel.app/

## 📱 Android Applications

### Customer Application APK

[Download Customer APK](https://drive.google.com/file/d/1qzYeo8r_JULQk-UBpCjQ4SVzK3_HcrDe/view?usp=sharing)

### Delivery Partner Application APK

[Download Delivery Partner APK](https://drive.google.com/file/d/1rB2Gy59SG1pDe_zYpoqr6cNHpTStMoWc/view?usp=sharing)

### Build APKs with Capacitor

The Android wrappers open the customer and delivery login routes on the deployed website and require an internet connection.

On Windows, install Android Studio with its Android SDK, then run these commands from the repository root. In Android Studio, choose **Build > Build APK(s)** for each project:

```powershell
Set-Location mobile\customer
npm install
npx cap sync android
npx cap open android

Set-Location ..\delivery
npm install
npx cap sync android
npx cap open android
```

The installable debug APKs are generated at:

- `mobile\customer\android\app\build\outputs\apk\debug\app-debug.apk`
- `mobile\delivery\android\app\build\outputs\apk\debug\app-debug.apk`

These debug APKs are signed for testing and sideloading; publishing to Google Play requires a release signing keystore.

---

## 🔑 Demo Credentials

### Customer Application

```text
Mobile Number: 1234567890
OTP: 123456
```

### Delivery Partner Application

```text
Mobile Number: 8674568943
Password: 123456
```

### Admin Dashboard

```text
Email: maheshags@gmail.com
Password: 123456
```


## 🚀 Project Overview

The system consists of:

- 🌐 Admin Web Dashboard
- 📱 Customer Android Application
- 🚚 Delivery Partner Android Application

---



## 👤 Customer Application Features

- Mobile Number Authentication
- Browse Food Menu
- Category Based Filtering
- Add to Cart
- Place Orders
- Order History
- Profile Management
- Ratings and Reviews
- Real-Time Order Status Updates

---

## 👨‍💼 Admin Dashboard Features

### Dashboard
- Revenue Analytics
- Order Statistics
- Inventory Insights
- Customer Metrics

### Food Management
- Add Food Items
- Edit Food Items
- Delete Food Items
- Manage Availability

### Category Management
- Add Categories
- Update Categories
- Remove Categories

### Inventory Management
- Stock Tracking
- Low Stock Alerts
- Inventory Analytics

### Order Management
- View Orders
- Accept Orders
- Reject Orders
- Assign Orders to Delivery Partners

### Delivery Team Management
- Add Delivery Partners
- Manage Delivery Accounts
- View Active Delivery Personnel
- Assign Deliveries

---

## 🚚 Delivery Partner Application Features

- Secure Login
- View Assigned Orders
- Customer Information
- Delivery Address
- Contact Customer
- Update Delivery Status
- Mark Order as Out for Delivery
- Mark Order as Delivered
- Delivery History

---

## 🛠️ Technology Stack

### Frontend
- React
- TypeScript
- TanStack Router
- Tailwind CSS v4
- ShadCN UI

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Database
- MongoDB Atlas

### Deployment
- Vercel
- Render

---

## 📂 Project Structure

```text
dineflow-restaurant/
│
├── backend/
│
├── frontend/
│   ├── Admin Dashboard
│   ├── Customer Application
│   └── Delivery Partner Application
│
└── README.md
```

---



## 📈 Future Enhancements

- Online Payment Integration
- Push Notifications
- Live Delivery Tracking
- AI-Based Demand Prediction
- Multi Restaurant Support
- Loyalty Program
- Coupon Management
- Advanced Analytics


If you found this project useful, please consider giving it a star on GitHub.
