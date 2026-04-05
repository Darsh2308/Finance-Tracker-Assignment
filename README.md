# Finance Dashboard UI

A modern, interactive finance dashboard built with React, TypeScript, and Tailwind CSS. This application allows users to track their financial transactions, visualize spending patterns, and gain insights into their financial health.

## 🎯 Features

### Core Features

#### 1. Dashboard Overview
- **Summary Cards**: Display Total Balance, Total Income, and Total Expenses
- **Balance Trend Chart**: Line chart showing income vs expenses over the last 6 months
- **Spending by Category**: Interactive pie chart showing expense distribution
- **Monthly Comparison**: Bar chart comparing income and expenses by month

#### 2. Transactions Management
- **Transaction List**: View all transactions with date, description, category, type, and amount
- **Advanced Filtering**: Filter by transaction type, category, and search
- **Sorting**: Sort by date or amount in ascending/descending order
- **Export Functionality**: Download transactions as CSV
- **Responsive Design**: Card-based layout on mobile, table layout on desktop
- **Role-Based Actions**: Add, edit, and delete transactions (Admin only)

#### 3. Role-Based UI (RBAC)
- **Viewer Role**: Read-only access to all data
- **Admin Role**: Full access including add, edit, and delete operations
- **Easy Role Switching**: Dropdown selector in the header
- **Visual Indicators**: Clear badges and UI cues based on current role

#### 4. Insights & Analytics
- **Key Metrics**: Top spending category, average income/expense, savings rate
- **Monthly Comparison**: Detailed comparison of current vs previous month
- **Savings Trend**: Bar chart showing monthly savings over time
- **Top Categories**: List of top 5 spending categories with progress bars
- **Notable Transactions**: Highlights largest income and expense

#### 5. State Management
- **React Context**: Centralized state management using Context API
- **Local Storage Persistence**: All data persists across sessions
- **Real-time Updates**: Instant UI updates when data changes

### Optional Enhancements Implemented

✅ **Dark Mode**: Full dark mode support with theme toggle
✅ **Data Persistence**: Local storage for transactions, role, and theme
✅ **Export Functionality**: CSV export for transactions
✅ **Responsive Design**: Works seamlessly on all screen sizes
✅ **Empty State Handling**: Graceful handling of no data scenarios
✅ **Advanced Filtering**: Multiple filter options with clear indicators

## 🛠️ Tech Stack

- **Framework**: React 18.3.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Charts**: Recharts
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/                    # Reusable UI components
│   │   ├── Layout.tsx             # Main layout with navigation
│   │   ├── AddTransactionDialog.tsx
│   │   └── EditTransactionDialog.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx          # Dashboard overview page
│   │   ├── Transactions.tsx       # Transactions management page
│   │   └── Insights.tsx           # Financial insights page
│   ├── context/
│   │   └── AppContext.tsx         # Global state management
│   ├── data/
│   │   └── mockData.ts            # Mock transaction data generator
│   ├── types.ts                   # TypeScript type definitions
│   ├── routes.tsx                 # Route configuration
│   └── App.tsx                    # Main app component
└── styles/
    ├── tailwind.css               # Tailwind imports
    └── theme.css                  # Custom theme variables
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or pnpm

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. Open your browser and navigate to the local development URL

## 💡 Usage

### Switching Roles

Use the role selector in the header to switch between **Viewer** and **Admin** roles:
- **Viewer**: Can view all data but cannot modify anything
- **Admin**: Full access to add, edit, and delete transactions

### Adding Transactions (Admin Only)

1. Click the "Add Transaction" button on the Transactions page
2. Fill in the form with transaction details
3. Click "Add Transaction" to save

### Filtering Transactions

Use the filter panel on the Transactions page to:
- Search by description, category, or amount
- Filter by transaction type (income/expense)
- Filter by specific category
- Sort by date or amount

### Exporting Data

Click the "Export" button on the Transactions page to download your transactions as a CSV file.

### Dark Mode

Toggle between light and dark modes using the sun/moon icon in the header.

## 📊 Mock Data

The application comes with 120 pre-generated mock transactions spanning the last 6 months, including:

**Income Categories:**
- Salary
- Freelance
- Investment
- Bonus
- Other Income

**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Travel
- Other Expense

All data is stored in local storage and persists across sessions.

## 🎨 Design Decisions

### State Management
I chose **React Context** for state management because:
- The app has a moderate amount of shared state
- Context provides a simple, built-in solution without external dependencies
- Perfect for this scale of application
- Easy to understand and maintain

### Routing
**React Router** in data mode provides:
- Clean separation of pages
- Declarative routing
- Better user navigation experience
- URL-based navigation

### UI Components
Using **Radix UI** primitives ensures:
- Accessibility out of the box
- Headless components for full styling control
- Professional, production-ready components

### Responsive Design
- Mobile-first approach
- Card layouts for mobile, tables for desktop
- Touch-friendly buttons and interactions
- Adaptive navigation

## 🔒 Role-Based Access Control

The RBAC implementation is **frontend-only** for demonstration purposes:
- Role state is stored in Context and localStorage
- UI elements conditionally render based on role
- Clear visual feedback for current role
- Easy switching via dropdown selector

**Note**: In a production environment, RBAC would be enforced server-side with proper authentication and authorization.

## 🌟 Key Features Highlights

### User Experience
- **Intuitive Navigation**: Clear, easy-to-use navigation
- **Visual Feedback**: Color-coded income (green) and expenses (red)
- **Loading States**: Proper empty state handling
- **Responsive Charts**: Interactive, responsive visualizations
- **Smooth Transitions**: CSS transitions for better feel

### Code Quality
- **TypeScript**: Full type safety throughout
- **Component Modularity**: Reusable, single-responsibility components
- **Clean Architecture**: Logical separation of concerns
- **Consistent Styling**: Unified design system

### Performance
- **Optimized Rendering**: useMemo for expensive computations
- **Efficient Updates**: Targeted re-renders with Context
- **Local Storage**: Instant data access

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (cards, stacked layout)
- **Tablet**: 768px - 1024px (2-column grids)
- **Desktop**: > 1024px (full table views, multi-column grids)

## 🧪 Testing the Application

### As a Viewer
1. Set role to "Viewer"
2. Notice that "Add Transaction" button is hidden
3. Edit and delete actions are not available
4. All viewing and filtering features work normally

### As an Admin
1. Set role to "Admin"
2. "Add Transaction" button is visible
3. Can edit and delete existing transactions
4. All CRUD operations are available

## 🚧 Future Enhancements

Possible improvements for a production version:
- Backend API integration
- User authentication
- Real-time data synchronization
- Budget planning features
- Recurring transactions
- Multiple currency support
- Advanced analytics (forecasting, trends)
- Transaction attachments (receipts)
- Data import from bank APIs
- Mobile app version

## 📝 Notes

- This is a **frontend demonstration** project
- Data is stored locally in the browser
- No backend or database is required
- Perfect for evaluation and portfolio purposes
- All data is generated or user-created

## 🎓 Learning Outcomes

This project demonstrates:
- Modern React patterns and hooks
- TypeScript for type safety
- State management with Context
- Responsive design principles
- Data visualization with charts
- Role-based UI implementation
- Local storage persistence
- Component composition
- Clean code practices

---

**Built for evaluation purposes** | Demonstrates frontend development skills in React, TypeScript, and modern web technologies.
