# DryfruitsWala E-commerce Platform

A full-stack e-commerce application for purchasing dry fruits, seeds, and herbal extracts. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring Razorpay payment integration and a complete admin dashboard.

## Prerequisites

Before running this project, make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16.x or later)
- [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas cluster)
- Git

## Getting Started

Follow these steps to set up the project locally on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/pcryzen5/ecommerce-dryfruits-.git
cd ecommerce-dryfruits-
```

### 2. Backend Setup

Open a terminal and navigate to the `server` directory:

```bash
cd server
npm install
```

#### Environment Variables
Create a `.env` file in the `server` directory and add the following configuration:

```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/?appName=Cluster0

# ── Twilio WhatsApp (Optional) ──────────────────────────
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
ADMIN_WHATSAPP_NUMBER=whatsapp:+91XXXXXXXXXX

# ── Razorpay (Get from dashboard.razorpay.com) ────────
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXXXXXX
RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here
```
*(Make sure to replace the placeholder values with your actual API keys and database URIs)*

#### Database Seeding
To populate the database with initial sample products and create an admin account, run:

```bash
npm run seed
npm run create-admin
```

#### Run the Server
Start the backend development server:

```bash
npm run dev
```
The server will be running at `http://localhost:5000`.

---

### 3. Frontend Setup

Open a **new** terminal window and navigate to the `client` directory:

```bash
cd client
npm install
```

#### Run the Client
Start the Vite development server:

```bash
npm run dev
```
The frontend will be running at `http://localhost:5173`.

## Default Admin Credentials
If you ran the `npm run create-admin` script successfully, you can log into the admin dashboard (`http://localhost:5173/admin/login`) with:
- **Email:** admin@dryfruitswala.com
- **Password:** admin123

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS (or Vanilla CSS depending on current config)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JSON Web Tokens (JWT)
- **Payments:** Razorpay API