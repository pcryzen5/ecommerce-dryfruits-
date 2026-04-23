# Migration Plan: SQLite to MongoDB

Migrating the backend database from a local SQLite file to a MongoDB database (e.g., MongoDB Atlas). This will make the application cloud-ready and scalable.

## User Review Required

> [!IMPORTANT]
> **Data Migration**: This plan assumes a fresh start on MongoDB. Existing data in your local `database.db` will not be automatically transferred to MongoDB. If you need the existing data migrated, please let me know.

> [!WARNING]
> **ID Format Change**: MongoDB uses alphanumeric `_id` strings (ObjectIds) instead of auto-incrementing integers. While the frontend is built to handle ID strings, any manual bookmarks or hardcoded IDs in your local testing will change.

## Proposed Changes

### Dependencies
- Install `mongoose` npm package.
- Add `MONGODB_URI` to `.env`.

### Database Configuration
#### [MODIFY] [db.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/config/db.js)
- Replace `better-sqlite3` initialization with `mongoose.connect()`.
- Export a connection handler.

### Models [NEW]
Create a new `server/models` directory with the following schemas:
- `User.js`: Name, Email (unique), Password, Role.
- `Product.js`: Name, Category, Price, SalePrice, Weight, Image, Description, Nutrition, InStock, Rating, OnSale.
- `Order.js`: Customer details, items (as an array of objects), Total, Status.
- `Review.js`: Product reference, User name, Rating, Comment.
- `Contact.js`: Name, Email, Phone, Message.

### Route Refactoring
#### [MODIFY] [auth.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/routes/auth.js)
- Update login logic to fetch from User model.
#### [MODIFY] [products.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/routes/products.js)
- Update listing with MongoDB query syntax (`find`, `regex` for search).
- Update CRUD operations using Mongoose methods (`create`, `findByIdAndUpdate`, `findByIdAndDelete`).
#### [MODIFY] [orders.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/routes/orders.js)
- Update order placement and status updates.
- Refactor the `/stats` endpoint to use MongoDB aggregation pipelines for revenue and order counts.
#### [MODIFY] [reviews.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/routes/reviews.js)
- Update review submission and the average rating recalculation logic.
#### [MODIFY] [contact.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/routes/contact.js)
- Update contact form submission.

### Seeding
#### [MODIFY] [seed.js](file:///c:/Users/shubhAM/Desktop/Dryfruits_wala/server/seed.js)
- Rewrite the seeding script to clear MongoDB collections and insert initial products/admin users.

## Open Questions
- Do you already have a MongoDB Atlas account/URI, or should I help you set one up locally for now?
- Do you want me to write a one-time migration script to copy your current SQLite data into MongoDB?

## Verification Plan

### Automated Tests
- Run `npm install mongoose` and verify connection.
- Run `node seed.js` to populate the new database.
- Use the Browser tool to verify:
    - Products load correctly on the homepage.
    - Admin login still works with migrated data.
    - A test order can be placed and viewed in MongoDB.

### Manual Verification
- Verify that the Admin Dashboard stats (Revenue, Orders) show correct data from MongoDB.
