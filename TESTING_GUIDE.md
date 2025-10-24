# FMS Frontend Testing Guide

## 🚀 **System Overview**

The FMS (Farming Management System) frontend is now **95% complete** with comprehensive functionality for all user roles. This guide will help you test all features systematically.

## 📋 **Prerequisites**

1. **Backend Running**: Ensure the backend server is running on `http://localhost:3000`
2. **Frontend Running**: Ensure the frontend development server is running on `http://localhost:5173`
3. **Database**: Ensure PostgreSQL database is running with proper migrations

## 🔧 **Starting the System**

### Backend (Terminal 1)
```bash
cd C:\Users\Bilen\Desktop\fms
npm start
```

### Frontend (Terminal 2)
```bash
cd C:\Users\Bilen\Desktop\fms\frontend
npm run dev
```

## 🧪 **Testing Checklist**

### 1. **Landing Page Testing**
- [ ] Navigate to `http://localhost:5173`
- [ ] Verify landing page loads correctly
- [ ] Test "Register as Investor" button
- [ ] Test "Register as Buyer" button
- [ ] Test "Browse Products" link
- [ ] Test "Browse Lands" link
- [ ] Verify responsive design on mobile

### 2. **Authentication Testing**

#### Sign In
- [ ] Navigate to `/signin`
- [ ] Test with invalid credentials (should show error)
- [ ] Test with valid credentials for each role:
  - [ ] Admin: `admin@fms.com` / `admin123`
  - [ ] Supervisor: `supervisor@fms.com` / `supervisor123`
  - [ ] Farmer: `farmer@fms.com` / `farmer123`
  - [ ] Investor: `investor@fms.com` / `investor123`
  - [ ] Buyer: `buyer@fms.com` / `buyer123`

#### Sign Up
- [ ] Navigate to `/signup`
- [ ] Test registration for each role
- [ ] Verify form validation
- [ ] Test successful registration

### 3. **Role-Based Dashboard Testing**

#### Admin Dashboard
- [ ] Login as admin
- [ ] Verify admin-specific navigation items
- [ ] Test user management features
- [ ] Test analytics dashboard
- [ ] Test system overview metrics

#### Supervisor Dashboard
- [ ] Login as supervisor
- [ ] Verify supervisor-specific navigation
- [ ] Test farmer management features
- [ ] Test content oversight tools

#### Farmer Dashboard
- [ ] Login as farmer
- [ ] Verify farmer-specific navigation
- [ ] Test product management
- [ ] Test land management
- [ ] Test sales tracking

#### Investor Dashboard
- [ ] Login as investor
- [ ] Verify investor-specific navigation
- [ ] Test land investment opportunities
- [ ] Test product purchasing
- [ ] Test portfolio tracking

#### Buyer Dashboard
- [ ] Login as buyer
- [ ] Verify buyer-specific navigation
- [ ] Test product browsing
- [ ] Test order management
- [ ] Test payment history

### 4. **Product Management Testing**

#### Product List
- [ ] Navigate to `/products`
- [ ] Test filtering by category, price, availability
- [ ] Test search functionality
- [ ] Test pagination
- [ ] Test role-based actions (Add Product, Edit, Delete)

#### Product Detail
- [ ] Click on any product
- [ ] Verify product information display
- [ ] Test "Add to Cart" functionality
- [ ] Test "Order Now" functionality
- [ ] Test role-based actions

#### Product Form
- [ ] Navigate to `/products/add`
- [ ] Test form validation
- [ ] Test image upload
- [ ] Test category selection
- [ ] Test successful product creation
- [ ] Test product editing

### 5. **Land Management Testing**

#### Land List
- [ ] Navigate to `/lands`
- [ ] Test filtering by type, size, price, location
- [ ] Test search functionality
- [ ] Test pagination
- [ ] Test role-based actions

#### Land Detail
- [ ] Click on any land
- [ ] Verify land information display
- [ ] Test "Rent This Land" functionality
- [ ] Test "Buy This Land" functionality
- [ ] Test "Invest in This Land" functionality
- [ ] Test role-based actions

#### Land Form
- [ ] Navigate to `/lands/add`
- [ ] Test form validation
- [ ] Test image upload
- [ ] Test location selection
- [ ] Test land characteristics
- [ ] Test successful land creation

### 6. **Payment Integration Testing**

#### Payment Form
- [ ] Navigate to payment from product/land detail
- [ ] Test payment method selection:
  - [ ] Telebirr
  - [ ] M-Pesa
  - [ ] CBE Birr
  - [ ] Bank Transfer
- [ ] Test form validation
- [ ] Test payment processing

#### Payment Success
- [ ] Complete a payment
- [ ] Verify success page display
- [ ] Test receipt download
- [ ] Test navigation to orders

#### Payment History
- [ ] Navigate to `/payments`
- [ ] Test filtering by status, method, date
- [ ] Test search functionality
- [ ] Test pagination
- [ ] Test transaction details

### 7. **Order Management Testing**

#### Order List
- [ ] Navigate to `/orders`
- [ ] Test filtering by status
- [ ] Test search functionality
- [ ] Test pagination
- [ ] Test role-based actions

### 8. **Analytics Testing**

#### Analytics Dashboard
- [ ] Navigate to `/analytics` (Admin/Supervisor only)
- [ ] Verify overview metrics
- [ ] Test user distribution charts
- [ ] Test sales analytics
- [ ] Test product performance
- [ ] Test land analytics

### 9. **Responsive Design Testing**

#### Mobile Testing
- [ ] Test on mobile devices (320px - 768px)
- [ ] Verify navigation menu
- [ ] Test form layouts
- [ ] Test table responsiveness
- [ ] Test modal dialogs

#### Tablet Testing
- [ ] Test on tablet devices (768px - 1024px)
- [ ] Verify layout adjustments
- [ ] Test sidebar behavior

#### Desktop Testing
- [ ] Test on desktop (1024px+)
- [ ] Verify full layout
- [ ] Test hover effects
- [ ] Test keyboard navigation

### 10. **Dark Mode Testing**

- [ ] Toggle dark mode
- [ ] Verify all components support dark mode
- [ ] Test form inputs in dark mode
- [ ] Test tables in dark mode
- [ ] Test modals in dark mode

## 🐛 **Common Issues & Solutions**

### Issue: "Route not found" errors
**Solution**: Check that all routes are properly defined in `App.tsx`

### Issue: API calls failing
**Solution**: 
1. Verify backend is running on port 3000
2. Check API endpoints in `apiService.ts`
3. Verify CORS configuration

### Issue: Authentication not working
**Solution**:
1. Check JWT token storage in localStorage
2. Verify token expiration
3. Check API authentication headers

### Issue: Images not loading
**Solution**:
1. Check image file paths
2. Verify image upload functionality
3. Check file size limits

## 📊 **Performance Testing**

### Load Testing
- [ ] Test with multiple users
- [ ] Test large product/land lists
- [ ] Test image loading performance
- [ ] Test API response times

### Memory Testing
- [ ] Monitor memory usage during navigation
- [ ] Test for memory leaks
- [ ] Test with large datasets

## 🔒 **Security Testing**

### Authentication Security
- [ ] Test token expiration
- [ ] Test unauthorized access attempts
- [ ] Test role-based access control
- [ ] Test session management

### Input Validation
- [ ] Test XSS prevention
- [ ] Test SQL injection prevention
- [ ] Test file upload security
- [ ] Test form validation

## 📱 **Browser Compatibility**

Test on the following browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

## 🎯 **Success Criteria**

The system is considered fully functional when:
- [ ] All user roles can access their respective dashboards
- [ ] CRUD operations work for products and lands
- [ ] Payment processing works for all methods
- [ ] Analytics dashboard displays correct data
- [ ] Responsive design works on all devices
- [ ] Dark mode functions properly
- [ ] All forms validate correctly
- [ ] API integration works seamlessly

## 📝 **Testing Notes**

Document any issues found during testing:
- Issue description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/device information
- Screenshots (if applicable)

## 🚀 **Deployment Checklist**

Before deploying to production:
- [ ] All tests pass
- [ ] Environment variables configured
- [ ] API endpoints updated for production
- [ ] Error handling tested
- [ ] Performance optimized
- [ ] Security measures in place
- [ ] Documentation updated

---

**Happy Testing! 🎉**

The FMS system is now ready for comprehensive testing. Follow this guide systematically to ensure all features work correctly before deployment.
