# 🍽️ Restaurant POS System

Complete Point of Sale system for Swiss restaurants with table service, counter service, kitchen display, and full management capabilities.

## ✨ Features

### Core POS System
- ✅ **Full POS Interface** - Touch-optimized menu with categories and real-time order management
- ✅ **Swiss VAT Calculation** - Automatic calculation with 7.7% (standard) and 2.5% (reduced) rates
- ✅ **Multi-Service Modes** - Table service, counter service, and takeaway
- ✅ **Real-time Order Management** - Live order updates with Zustand state management
- ✅ **Kitchen Display System (KDS)** - Real-time order tracking for kitchen staff

### Swiss Market Features
- 🇨🇭 **Swiss Currency (CHF)** - Formatted pricing and calculations
- 🧾 **Swiss VAT Compliance** - Proper VAT breakdown on all receipts
- 🌍 **Multi-language Support** - German, French, Italian, English (ready to implement)
- 📱 **TWINT Integration** - Swiss mobile payment system (ready to implement)

### Database & Backend
- ✅ **Complete Prisma Schema** - Users, Tables, Orders, Menu, Payments, Inventory, Customers
- ✅ **Role-Based Access Control** - Admin, Manager, Waiter, Kitchen, Cashier roles
- ✅ **Audit Logging** - Track all critical operations for compliance
- ✅ **Inventory Management** - Stock tracking with alerts and supplier management

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ (optional for development)
- npm

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   - Home: http://localhost:3000
   - POS Terminal: http://localhost:3000/pos
   - Kitchen Display: http://localhost:3000/kitchen

### Database Setup (Optional)

If you want to connect to a real database:

1. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

2. **Configure database in `.env`**
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/restaurant_pos"
   ```

3. **Run migrations**
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

## 📁 Project Structure

```
restaurant-pos/
├── app/
│   ├── (pos)/           # POS terminal pages
│   ├── (kitchen)/       # Kitchen display pages
│   ├── (admin)/         # Admin panel pages (coming soon)
│   ├── api/             # API routes
│   └── page.tsx         # Home page
├── components/
│   ├── ui/              # Base UI components (shadcn/ui)
│   ├── pos/             # POS-specific components
│   ├── kitchen/         # Kitchen display components
│   └── admin/           # Admin panel components
├── lib/
│   ├── utils/           # Utility functions
│   │   ├── vat.ts       # Swiss VAT calculations
│   │   ├── currency.ts  # Currency formatting
│   │   └── auth.ts      # Authentication helpers
│   ├── store/           # Zustand state stores
│   └── prisma.ts        # Prisma client
├── prisma/
│   └── schema.prisma    # Database schema
└── public/              # Static assets
```

## 💳 Payment Methods (Ready to Implement)

- 💵 **Cash** - With change calculation
- 💳 **Credit/Debit Cards** - Via Stripe Terminal
- 📱 **TWINT** - Swiss mobile payment (QR code)
- 🍎 **Apple Pay / Google Pay**
- 🎫 **Vouchers**

## 🧮 Swiss VAT Rates

- **Standard Rate (7.7%)** - Most food items, alcohol, dine-in
- **Reduced Rate (2.5%)** - Takeaway food, non-alcoholic drinks

VAT is automatically calculated based on item type.

## 👥 User Roles

| Role | Permissions |
|------|------------|
| **Admin** | Full system access, configuration, reports |
| **Manager** | Reports, refunds, discounts, inventory |
| **Waiter** | Take orders, process payments |
| **Kitchen** | View KDS, mark items prepared |
| **Cashier** | Process payments only |

## 📱 Current Features

### ✅ POS Terminal
- Fast menu item selection by category
- Real-time order building
- Quantity adjustment
- Order total with VAT breakdown
- Table/Counter/Takeaway modes
- Touch-optimized interface

### ✅ Kitchen Display System
- Three-column layout (New → Cooking → Ready)
- Color-coded urgency
- Allergen warnings
- Special instructions
- One-tap status updates
- Real-time timer display

### ✅ Database Schema
- Complete relational schema
- Multi-language support ready
- Audit logging built-in
- Inventory management ready
- Customer loyalty ready

## 🚧 Coming Soon

- Payment processing (Cash, Card, TWINT)
- Receipt printing
- Admin panel (Menu & User management)
- Reports & Analytics
- Multi-language UI
- Offline mode
- Table management with floor plan
- Bill splitting
- Real-time WebSocket updates

## 🛠️ Tech Stack

- **Frontend:** Next.js 14+, React, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **State:** Zustand
- **Database:** PostgreSQL + Prisma ORM
- **Real-time:** Socket.io (planned)
- **Payments:** Stripe Terminal (planned)

## 📞 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📄 License

Proprietary - All rights reserved

---

**Built for Swiss Restaurants** 🇨🇭
