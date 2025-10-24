# 🚀 FMS Server Startup Guide

## **PowerShell Commands (Windows)**

Since PowerShell doesn't support `&&` operator, use these separate commands:

### **1. Start Backend Server**
```powershell
# Navigate to main FMS directory
cd C:\Users\Bilen\Desktop\fms

# Start backend server
npm start
```

### **2. Start Frontend Server (New Terminal)**
```powershell
# Navigate to frontend directory
cd C:\Users\Bilen\Desktop\fms\frontend

# Start frontend development server
npm run dev
```

## **Alternative: Using Command Prompt (cmd)**

If you prefer using Command Prompt instead of PowerShell:

### **1. Start Backend Server**
```cmd
cd C:\Users\Bilen\Desktop\fms
npm start
```

### **2. Start Frontend Server (New Terminal)**
```cmd
cd C:\Users\Bilen\Desktop\fms\frontend
npm run dev
```

## **Access URLs**

Once both servers are running:

- **Frontend**: `http://localhost:5173/`
- **Backend API**: `http://localhost:3000/api/v1`
- **Login Page**: `http://localhost:5173/signin`

## **Demo Login Credentials**

The login page now includes demo credentials for all roles:

### **Admin**
- **Email**: `admin@fms.com`
- **Password**: `admin123`
- **Access**: Full system control, user management, analytics

### **Supervisor**
- **Email**: `supervisor@fms.com`
- **Password**: `supervisor123`
- **Access**: Farmer management, content oversight

### **Farmer**
- **Email**: `farmer@fms.com`
- **Password**: `farmer123`
- **Access**: Product/land management, sales tracking

### **Investor**
- **Email**: `investor@fms.com`
- **Password**: `investor123`
- **Access**: Investment opportunities, portfolio tracking

### **Buyer**
- **Email**: `buyer@fms.com`
- **Password**: `buyer123`
- **Access**: Product browsing, order management

## **Quick Testing Steps**

1. **Start both servers** using the commands above
2. **Open browser** and go to `http://localhost:5173/`
3. **Click "Sign In"** or go directly to `http://localhost:5173/signin`
4. **Use demo credentials** - click "Use" buttons to auto-fill
5. **Test each role** by logging in with different credentials
6. **Explore dashboards** - each role has unique features and navigation

## **Troubleshooting**

### **If npm is not recognized:**
- Make sure Node.js is installed
- Try using `npx` instead: `npx npm start`

### **If ports are busy:**
- Backend: Change port in backend configuration
- Frontend: Vite will automatically suggest a different port

### **If servers won't start:**
- Check if dependencies are installed: `npm install`
- Check for any error messages in the terminal

## **Success Indicators**

✅ **Backend Running**: Should show "Server running on port 3000"
✅ **Frontend Running**: Should show "Local: http://localhost:5173/"
✅ **Login Page**: Should show demo credentials section
✅ **Landing Page**: Should load at `http://localhost:5173/`

---

**Happy Testing! 🎉**
