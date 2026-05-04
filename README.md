# O'Art — Artisan Marketplace Platform

An online marketplace connecting artisans with customers who appreciate handcrafted products. Artisans can set up their own stores to showcase and sell their work, while customers can discover unique handmade items, chat directly with makers, and support local craftsmanship. Built with React and Spring Boot.

---

## What It Does

O'Art is a platform built for artisans and craftspeople. Artisans can create their own storefront, upload photos of their handmade products, manage orders, and communicate with customers. Buyers can browse handcrafted items, compare products, save favorites, and message artisans directly. Admins manage the platform and run challenges to reward active artisans.

---

## User Roles

**Customers** — Browse handcrafted products, shop, manage orders, chat with artisans  
**Artisans** — Run their store, showcase their work, process orders, reply to messages  
**Admins** — Manage the platform: users, stores, analytics, artisan challenges

---

## Main Features

### For Customers

- Home page with featured handcrafted products
- Shop page with category filters (jewelry, pottery, textiles, etc.)
- Product search by keyword
- Product detail pages with image gallery, ratings, artisan info
- Compare two products side-by-side
- Shopping cart and wishlist
- Checkout and order tracking
- Artisan store pages to see all their work
- Rate and review products
- Chat with artisans in real-time
- Submit complaints
- Save credit cards
- Profile management (name, address, photo, etc.)

### For Artisans

- Store dashboard with sales overview
- Add, edit, and delete products (your handmade items)
- Upload multiple product images with cropping
- View and process incoming orders
- Reply to customer messages
- Update store info (name, logo, description, story)

### For Admins

- View and manage all user accounts (block/delete users)
- Oversee all artisan stores on the platform
- Create and manage product categories
- Handle customer complaints
- Analytics dashboard with charts (Chart.js)
- Create artisan challenges and track points
- Start challenge cycles and reset artisan credits

---

## Tech Stack

### Frontend
- React 18 with React Router v6
- Bootstrap 5 + Material UI
- Axios for API calls
- Formik + Yup for forms
- Cloudinary for images
- react-easy-crop for image editing
- Chart.js for admin charts
- TalkJS for real-time chat
- React Context for auth state

### Backend
- Java 17 + Spring Boot 3
- Spring Security + JWT authentication
- Spring Data JPA + Hibernate
- MySQL 8
- Spring Mail (Gmail SMTP)
- Cloudinary SDK for image uploads
- Stripe for payments
- Lombok

### External Services
- **Cloudinary** — Image hosting (products, logos, profile pics)
- **Gmail SMTP** — Emails (verification, password reset)
- **Stripe** — Payment processing
- **TalkJS** — Chat infrastructure

---

## How It Works

```
React Frontend (port 3000)
         ↓ HTTP/REST
Spring Boot API (port 8080)
         ↓ JPA
MySQL Database
```

Frontend and backend are fully separated. React talks to Spring Boot over HTTP. JWT tokens handle authentication — stored in localStorage and sent in the Authorization header.

---

## Project Structure

```
e-commerce/
├── src/                          # React frontend
│   ├── PagesClient/             # Customer pages (home, shop, cart, etc.)
│   ├── PagesVendeur/            # Seller pages (store dashboard, products)
│   ├── PagesAdmin/              # Admin pages (users, stats, challenges)
│   ├── PagesCommun/             # Auth pages (login, register, etc.)
│   ├── services/                # API calls
│   ├── helpers/                 # AuthContext
│   ├── crop/                    # Image cropping modals
│   └── cssfiles/                # Stylesheets
│
└── E-commerce-backend (Last)/   # Spring Boot backend
    └── src/main/java/
        ├── Controller/          # REST endpoints
        ├── model/               # JPA entities
        ├── repository/          # Database repos
        ├── auth/                # Auth DTOs
        ├── jwt/                 # JWT filter
        └── security/            # Password encoder
```

---

## Database Models

Main entities:
- **Utilisateur** — Users (customer/artisan/admin)
- **Magasin** — Artisan stores
- **Produit** — Handcrafted products
- **Categorie / SousCategorie** — Product categories
- **Panier / ArticlePanier** — Shopping cart
- **Commande / ArticleCommande** — Orders
- **ListeFavoris** — Wishlist
- **Commentaire / Evaluation** — Reviews and ratings
- **Messages** — Chat messages between customers and artisans
- **ImagesProd** — Product images (Cloudinary URLs)
- **CarteCredit** — Saved payment cards
- **challenges** — Artisan gamification challenges

---

## API Routes

Base URL: `http://localhost:8080`

- **/api/v1/account** — Auth (login, register, verify email, reset password)
- **/** — Products (CRUD, search, filter handcrafted items)
- **/** — Cart & Orders (add to cart, checkout, order history)
- **/** — Artisan Stores (get store info, update images)
- **/** — Categories (admin CRUD)
- **/** — Search (by keyword, category, artisan)
- **/** — Artisan orders (view, process customer orders)
- **/** — User management (admin: block, delete)
- **/** — Messaging (customer ↔ artisan chat)
- **/** — Credit cards (add, list, update)
- **/api/commentaires** — Product reviews
- **/api/complaints** — Submit/view complaints
- **/** — Challenges (admin gamification for artisans)

---

## Getting Started

### Prerequisites
- Java 17+
- Maven
- Node.js 16+
- MySQL 8
- Cloudinary account
- Gmail with App Password

### Backend Setup

1. Create database:
```sql
CREATE DATABASE `e-commerce`;
```

2. Copy secrets template:
```bash
cp E-commerce-backend\ \(Last\)/E-commerce-backend/src/main/resources/secrets.properties.example \
   E-commerce-backend\ \(Last\)/E-commerce-backend/src/main/resources/secrets.properties
```

3. Fill in `secrets.properties`:
```properties
app.jwt.secret=your_jwt_secret_here
spring.mail.password=your_gmail_app_password
app.cloudinary.api-key=your_cloudinary_key
app.cloudinary.api-secret=your_cloudinary_secret
```

4. Update `application.properties` with MySQL credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/e-commerce?
spring.datasource.username=root
spring.datasource.password=your_password
```

5. Run backend:
```bash
cd E-commerce-backend\ \(Last\)/E-commerce-backend
./mvnw spring-boot:run
```

Backend runs at `http://localhost:8080`

### Frontend Setup

1. Install dependencies:
```bash
cd src
npm install
```

2. Start dev server:
```bash
npm start
```

Frontend runs at `http://localhost:3000`

---

## Configuration Files

**application.properties** (safe to commit):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/e-commerce?
spring.datasource.username=root
spring.datasource.password=your_password
app.cloudinary.cloud-name=your_cloudname
spring.mail.host=smtp.gmail.com
spring.mail.username=your_email@gmail.com
FRONTEND_URL=http://localhost:3000
```

**secrets.properties** (never commit — in .gitignore):
```properties
app.jwt.secret=...
spring.mail.password=...
app.cloudinary.api-key=...
app.cloudinary.api-secret=...
```

---

## Notes

- CORS is configured to allow requests from localhost:3000
- JWT tokens are stored in localStorage
- Email verification required for new accounts
- Artisans earn points through challenges
- All product images are stored on Cloudinary
- Real-time chat powered by TalkJS connects customers with artisans

---

An artisan marketplace built with React, Spring Boot, and MySQL.
