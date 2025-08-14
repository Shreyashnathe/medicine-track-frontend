# MediTrack Pro - Modern Medicine Inventory Management System

A completely redesigned, modern React frontend for comprehensive medicine inventory management with a beautiful, responsive UI and advanced features.

## Features

### 🏠 Dashboard
- **Overview Statistics**: Total medicines, expired count, expiring soon, low stock alerts
- **Quick Actions**: Easy navigation to all features
- **Alert Cards**: Visual warnings for expired and expiring medicines
- **Recent Medicines Table**: Latest medicine entries with status indicators

### 📋 Medicine Management
- **View All Medicines**: Complete list with search and filter capabilities
- **Add New Medicine**: Form with validation for adding medicines
- **Edit Medicine**: Update existing medicine details
- **Delete Medicine**: Remove medicines with confirmation dialog

### 🔍 Advanced Features
- **Search by Name**: Find medicines using partial name matching
- **Filter by Status**: View expired, expiring soon, or all medicines
- **Low Stock Alerts**: Automatic detection of medicines with count < 20
- **Expiry Tracking**: Visual status badges for medicine expiry status

### 📱 User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Supports existing theme system
- **Bootstrap Integration**: Consistent styling with existing components
- **Loading States**: User-friendly loading indicators
- **Error Handling**: Comprehensive error messages and validation

## Navigation

Access the Medicine Tracking system through the navbar dropdown:
- **Dashboard**: `/medicines/dashboard` - Main overview page
- **All Medicines**: `/medicines` - Complete medicine list
- **Add Medicine**: `/medicines/add` - Add new medicine form
- **Expired Medicines**: `/medicines/expired` - View expired medicines
- **Expiring Soon**: `/medicines/expiring-soon` - View medicines expiring within 30 days
- **Search**: `/medicines/search` - Search medicines by name

## API Integration

The frontend connects to your Spring Boot backend at `http://localhost:8080/api` and uses all available endpoints:

- `GET /medicines` - Fetch all medicines
- `GET /medicine/{id}` - Get medicine by ID
- `POST /medicine` - Add new medicine
- `PUT /medicine/{id}` - Update medicine
- `DELETE /medicine/{id}` - Delete medicine
- `GET /medicines/expired` - Get expired medicines
- `GET /medicines/expiring-soon` - Get medicines expiring soon
- `GET /medicines/search?name={name}` - Search medicines by name

## Medicine Status Indicators

- 🟢 **Good**: Medicine expires in more than 30 days
- 🟡 **Expiring Soon**: Medicine expires within 30 days
- 🔴 **Expired**: Medicine has passed expiry date
- 🔵 **Low Stock**: Medicine count is below 20 units

## Form Validation

The add/edit forms include comprehensive validation:
- Medicine ID must be positive and unique
- Name is required (max 255 characters)
- Price must be greater than 0
- Count must be non-negative
- Expiry date is required and cannot be in the past

## Getting Started

1. Ensure your Spring Boot backend is running on `http://localhost:8080`
2. Start the React development server: `npm run dev`
3. Navigate to `http://localhost:5173`
4. Use the "Medicine Tracking" dropdown in the navbar to access features

## Sample Data

The backend includes sample data with various medicine statuses for testing:
- Medicines with different expiry dates
- Some expired medicines
- Some expiring soon
- Various stock levels

## Technology Stack

- **React 18** - Frontend framework
- **React Router** - Navigation and routing
- **React Bootstrap** - UI components
- **Axios** - HTTP client for API calls
- **Bootstrap 5** - Styling and responsive design

## Future Enhancements

Potential improvements that could be added:
- Medicine categories and filtering
- Batch operations (bulk delete, update)
- Export functionality (CSV, PDF)
- Medicine usage tracking
- Supplier management
- Barcode scanning integration
- Email notifications for expiring medicines
- Advanced reporting and analytics