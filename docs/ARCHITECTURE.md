# StyleSync 2.0: Architecture

AI-powered fashion e-commerce platform that combines a classic online store, a conversational AI stylist, real-time chat, and trained Machine Learning recommendation models.

This document is the Phase 1 deliverable: architecture, workflows, database design and the development roadmap. It extends the existing StyleSync MERN project; it does not replace it.

> **Status:** Phase 1 (planning). Update the roadmap table at the bottom as each phase is completed.

---

## 1. Current state vs. StyleSync 2.0

| Area | Already in the project | To add |
|---|---|---|
| Backend | Express + Mongoose (ES modules). Models and controllers for Cart, Category, Chat, Notification, Order, Outfit, Payment, Product, PromoCode, Review, User, Wishlist, Address | Interactions, Recommendations, input validation, role checks, Groq stylist, Socket.IO, ML client, analytics |
| Frontend | Vite React app, plus legacy static pages (`index.html`, `outfit-builder.html`, `product-detail.html`) | Tailwind CSS, React Router, Axios, all pages ported to React, admin UI |
| ML | Nothing yet | Python FastAPI service serving trained models |

---

## 2. Technology stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios, socket.io-client |
| Backend | Node.js, Express, Mongoose, JWT, bcrypt, Socket.IO |
| Database | MongoDB (local for development, Atlas for deployment) |
| ML | Python, Pandas, NumPy, Scikit-learn, Matplotlib, Joblib, FastAPI (PyTorch optional) |
| LLM | Groq API with tool/function calling |

---

## 3. System architecture

```mermaid
flowchart TD
    UI["React app<br/>Vite, Tailwind, Router, Axios, socket.io-client"]
    API["Node / Express API<br/>port 5000"]
    WS["Socket.IO<br/>same server as the API"]
    ML["FastAPI ML service<br/>port 8000"]
    DB[("MongoDB")]
    GROQ["Groq API"]
    MODELS[("Saved models<br/>.joblib files")]
    TRAIN["Training scripts<br/>export, clean, train, evaluate"]

    UI -->|REST + JWT| API
    UI -->|WebSocket + JWT| WS
    WS --- API
    API --> DB
    API -->|tool calling, key stays server-side| GROQ
    API -->|prediction requests| ML
    ML -->|loads| MODELS
    TRAIN -->|reads interactions| DB
    TRAIN -->|saves| MODELS
```

Key rules:

- The Groq API key and all secrets live only in the backend `.env`, never in the browser.
- The LLM never invents product data. It only describes what the backend tools return.
- The ML service is separate from Node so models can be retrained and redeployed independently.

---

## 4. Real-time chat design

The chat is modeled on the original `Chat.jsx` Socket.IO example, upgraded for a real store.

| Original example | StyleSync 2.0 |
|---|---|
| Separate server on port 5001 | Same Express server as the API |
| Anyone types a name and joins | JWT verified in the socket handshake |
| Messages kept only in memory | Messages saved in MongoDB, history survives refresh |
| One public room | Private rooms per conversation |

### Channels

1. **Support chat (customer to admin).** One room per customer (`support:<userId>`). Admin inbox, unread counts, typing indicator, online status, and sharing of product or order cards.
2. **AI stylist chat.** Uses `POST /api/stylist` (Groq) rather than sockets. Same chat UI, stored in a conversation of type `ai`.
3. **Style Lounge (optional).** A public group room for logged-in users, like the original example.

### Socket events

| Event | Direction | Purpose |
|---|---|---|
| `join` | client to server | Join a conversation room (authorization checked) |
| `send_message` | client to server | Send and persist a message |
| `receive_message` | server to client | Deliver a new message |
| `typing` | both | Typing indicator |
| `mark_read` | client to server | Update read receipts and unread counts |
| `presence` | server to client | Online and offline status |

---

## 5. System workflows

### 5.1 Learning loop
User browses, frontend logs events, events stored in `interactions`, training scripts read them, models improve, recommendations improve.

### 5.2 AI stylist request
1. User sends a message (for example: "outfit for a wedding, budget 15,000, prefer pastel").
2. Node builds context: profile, style preferences, budget.
3. Node calls Groq with tool definitions (`searchProducts`, `getSimilarProducts`, `checkOutfitCompatibility`, `getPersonalizedPicks`).
4. Tools query MongoDB and the ML service, and return only real, in-stock products.
5. Groq writes the explanation using those results. The answer is saved in the conversation.

### 5.3 Recommendation engine
Final score blends: content-based similarity, collaborative filtering (when enough interaction data exists), the ML ranker score, and filters for stock, budget and preferences.

### 5.4 Cold start
A new user with no history gets items from the style quiz and stated preferences, plus popular and trending products. As interactions accumulate, the engine shifts to personalized ranking.

---

## 6. Database design

Existing collections are reviewed and extended, not recreated.

| Collection | Key fields |
|---|---|
| `users` | name, email (unique), passwordHash, role, gender, `stylePreferences` {styles, colors, occasions, budget range, sizes} |
| `products` | name, slug, description, category, subcategory, brand, price, discount, sizes, colors, images, styleTags, occasionTags, seasonTags, gender, stock, avgRating, reviewCount, isActive |
| `categories` | name, slug, parent, image |
| `orders` | user, item snapshots, address, payment, promo, subtotal, discount, total, status, statusHistory, trackingNumber |
| `reviews` | user, product, rating (1-5), comment. Unique per user and product |
| `wishlists` | user, products |
| `carts` | user, items {product, size, color, quantity} |
| `interactions` (new) | user, product, type (`view`, `click`, `add_to_cart`, `wishlist`, `purchase`, `rating`, `search`), value, sessionId, createdAt |
| `recommendations` (new) | user, kind (`personalized`, `similar`, `outfit`), items {product, score, reason}, modelVersion, expiresAt |
| `outfits` | items, occasion, compatibilityScore, createdBy |
| `conversations` (extends Chat) | type (`support`, `ai`, `lounge`), participants, lastMessage, unread counts, status |
| `messages` (new) | conversation, sender, senderRole (`customer`, `admin`, `ai`), text, attachment (product or order), readBy, createdAt |
| `notifications` | recipient, type, payload, read. Used for new messages and order status changes |

### Indexes

- `products`: text index on name, brand and tags; compound `(category, gender)`; `price`
- `interactions`: `(user, createdAt)` and `(product, type)`
- `messages`: `(conversation, createdAt)`
- `reviews`: unique `(user, product)`
- `recommendations`: TTL index on `expiresAt`
- All collections use Mongoose timestamps and schema-level validation.

---

## 7. Target folder structure

```
StyleSync/
├─ Backend/
│  ├─ config/          db connection, env validation
│  ├─ controllers/     one folder per feature (existing convention)
│  ├─ middleware/      auth, role checks, validation, error handler
│  ├─ model/           Mongoose models
│  ├─ routes/
│  ├─ services/        groq, mlClient, recommendation engine
│  ├─ sockets/         Socket.IO setup and chat handlers
│  ├─ seed/            sample products, users, interactions
│  ├─ utils/
│  └─ server.js
├─ Frontend/
│  └─ src/             api, components, context, hooks, pages (store, admin, chat), routes
├─ ml-service/
│  ├─ data/            raw and processed datasets
│  ├─ training/        preprocessing, feature engineering, training, evaluation
│  ├─ app/main.py      FastAPI prediction API
│  ├─ models/          saved .joblib files
│  └─ requirements.txt
└─ docs/
   └─ ARCHITECTURE.md
```

---

## 8. Machine Learning plan

| Model | Approach | Metrics |
|---|---|---|
| 1. Personalized recommendation | Hybrid: user-item matrix factorization (TruncatedSVD) plus content features, ranked by a gradient boosting model | Precision@K, Recall@K, NDCG@K, compared against a popularity baseline |
| 2. Outfit compatibility | Random Forest or Gradient Boosting on category, color, style and occasion pair features. Outputs a score and a compatible / incompatible label | Accuracy, F1, ROC-AUC |
| 3. Similar products | Cosine similarity over TF-IDF tags, one-hot features and scaled price | Category and style hit-rate |
| 4. Popularity prediction (optional) | Gradient boosting regressor on interaction and sales features | MAE, R² |

### Data honesty

- The project has no real interaction history yet, so the first training run uses a **generated dataset with documented assumptions** (stored alongside the generation script).
- Results from that run must be reported as **synthetic-data results**.
- Outfit labels come from stylist rules and curated outfits, with sampled negative examples.
- The pipeline is built to retrain on real `interactions` as they accumulate.
- Every phase includes data cleaning, feature engineering, a train/test split and evaluation. No model is described as trained until it has been trained and evaluated.

---

## 9. Security and quality requirements

- bcrypt password hashing and JWT authentication (also verified on socket connections)
- Role-based access control; admin routes protected
- Input validation on every API and schema-level validation in Mongoose
- Central error handling
- Secrets only in `.env` (never committed; `.env.example` documents the variables)
- Rate limiting on auth and stylist endpoints

---

## 10. Assumptions

- Local MongoDB for development. Moving to Atlas at deployment only changes `MONGO_URI`.
- The project keeps its ES-module style and extends existing models.
- Chat scope: support chat and AI stylist chat, with the Style Lounge optional.
- ML starts on documented synthetic data. Python 3.10 or newer is required.

---

## 11. Roadmap

Each phase follows the same format: objective, folder structure, files, complete code, explanation, install commands, how to test, then fix errors before moving on.

| Phase | Goal | How to verify | Status |
|---|---|---|---|
| 1 | Requirements, architecture, schema, roadmap | This document is reviewed and confirmed | Done |
| 2 | Audit repo; Tailwind, Router, Axios; layout; port legacy pages to React | Storefront shell runs | Next |
| 3 | Backend foundation: ESM cleanup, validation, error handling, seed 50+ products | Postman and Compass show seeded data | |
| 4 | Authentication and users: JWT, roles, profile, style preferences | Register, login, protected routes work | |
| 5 | Catalog and commerce: search, filters, reviews, wishlist, cart, checkout, order tracking, interaction logging | Complete purchase flow | |
| 5B | Real-time chat: Socket.IO, support chat, admin inbox, optional lounge | Two browsers chat live | |
| 6 | Groq AI stylist with tool calling | Outfit requests return real products | |
| 7 | ML data preparation and feature engineering | Clean dataset and data report | |
| 8 | Train and evaluate the models; save with Joblib | Metrics table and charts | |
| 9 | FastAPI prediction service | `/docs` page and endpoints respond | |
| 10 | Node and ML integration; cold-start strategy | Personalized home page | |
| 11 | Admin dashboard and analytics | Sales, popularity and ML monitoring views | |
| 12 | Testing, optimization, deployment | Live demo | |
