import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { AuthProvider } from "./context/AuthContext";
import { I18nProvider } from "./i18n/I18nContext";
import { ToastProvider } from "./components/ui/Toast";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import Unauthorized from "./pages/OtherPage/Unauthorized";
import LandingPage from "./pages/LandingPage/LandingPage";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";

// Dashboard imports - Role-specific dashboards
import AdminDashboard from "./pages/Admin/AdminDashboard";
import FarmerDashboard from "./pages/Farmer/FarmerDashboard";
import SupervisorDashboard from "./pages/Supervisor/SupervisorDashboard";
import InvestorDashboard from "./pages/Investor/InvestorDashboard";
import BuyerDashboard from "./pages/Buyer/BuyerDashboard";
import CooperativeDashboard from "./pages/Cooperative/CooperativeDashboard";
import GovernmentDashboard from "./pages/Government/GovernmentDashboard";
import NGODashboard from "./pages/NGO/NGODashboard";
import ResearcherDashboard from "./pages/Researcher/ResearcherDashboard";

// Product imports
import ProductList from "./pages/Products/ProductList";
import ProductDetail from "./pages/Products/ProductDetail";
import ProductForm from "./pages/Products/ProductForm";

// Land imports
import LandList from "./pages/Lands/LandList";
import LandDetail from "./pages/Lands/LandDetail";
import LandForm from "./pages/Lands/LandForm";

// Order imports
import OrderList from "./pages/Orders/OrderList";

// Payment imports
import PaymentForm from "./pages/Payments/PaymentForm";
import PaymentSuccess from "./pages/Payments/PaymentSuccess";
import PaymentHistory from "./pages/Payments/PaymentHistory";

// Analytics imports
import AnalyticsDashboard from "./pages/Analytics/AnalyticsDashboard";

// Sector imports
import FisheriesPage from "./pages/Sectors/FisheriesPage";
import ForestryPage from "./pages/Sectors/ForestryPage";
import AgroProcessingPage from "./pages/Sectors/AgroProcessingPage";

// Cooperative imports
import CooperativeMembers from "./pages/Cooperative/CooperativeMembers";
import CooperativeResources from "./pages/Cooperative/CooperativeResources";
import CooperativeHarvest from "./pages/Cooperative/CooperativeHarvest";
import CooperativeMeetings from "./pages/Cooperative/CooperativeMeetings";
import CooperativeEquipment from "./pages/Cooperative/CooperativeEquipment";

// NGO imports
import NGOPrograms from "./pages/NGO/NGOPrograms";
import NGOCommunities from "./pages/NGO/NGOCommunities";
import NGOFunding from "./pages/NGO/NGOFunding";

// Government imports
import GovernmentPolicies from "./pages/Government/GovernmentPolicies";
import GovernmentSubsidies from "./pages/Government/GovernmentSubsidies";

// Researcher imports
import ResearcherStudies from "./pages/Researcher/ResearcherStudies";
import ResearcherData from "./pages/Researcher/ResearcherData";

// Component to handle role-based routing
const AppRoutes: React.FC = () => {

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/payments/process" element={<PaymentForm />} />
      <Route path="/payments/success" element={<PaymentSuccess />} />

      {/* Protected Routes with Role-based Access */}
      <Route element={<AppLayout />}>
        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute requiredRoles={["admin"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="products/:id/edit" element={<ProductForm />} />
              <Route path="products/add" element={<ProductForm />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="lands/:id/edit" element={<LandForm />} />
              <Route path="lands/add" element={<LandForm />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
              {/* Add more admin routes here */}
            </Routes>
          </ProtectedRoute>
        } />

        {/* Supervisor Routes */}
        <Route path="/supervisor/*" element={
          <ProtectedRoute requiredRoles={["supervisor"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<SupervisorDashboard />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="products/:id/edit" element={<ProductForm />} />
              <Route path="products/add" element={<ProductForm />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="lands/:id/edit" element={<LandForm />} />
              <Route path="lands/add" element={<LandForm />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
              {/* Add more supervisor routes here */}
            </Routes>
          </ProtectedRoute>
        } />

        {/* Farmer Routes */}
        <Route path="/farmer/*" element={
          <ProtectedRoute requiredRoles={["farmer"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<FarmerDashboard />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="products/:id/edit" element={<ProductForm />} />
              <Route path="products/add" element={<ProductForm />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="lands/:id/edit" element={<LandForm />} />
              <Route path="lands/add" element={<LandForm />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              {/* Add more farmer routes here */}
            </Routes>
          </ProtectedRoute>
        } />

        {/* Investor Routes */}
        <Route path="/investor/*" element={
          <ProtectedRoute requiredRoles={["investor"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<InvestorDashboard />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              {/* Add more investor routes here */}
            </Routes>
          </ProtectedRoute>
        } />

        {/* Buyer Routes */}
        <Route path="/buyer/*" element={
          <ProtectedRoute requiredRoles={["buyer"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<BuyerDashboard />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              {/* Add more buyer routes here */}
            </Routes>
          </ProtectedRoute>
        } />

        {/* Cooperative Routes */}
        <Route path="/cooperative/*" element={
          <ProtectedRoute requiredRoles={["cooperative"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<CooperativeDashboard />} />
              <Route path="members" element={<CooperativeMembers />} />
              <Route path="resources" element={<CooperativeResources />} />
              <Route path="harvest" element={<CooperativeHarvest />} />
              <Route path="meetings" element={<CooperativeMeetings />} />
              <Route path="equipment" element={<CooperativeEquipment />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
            </Routes>
          </ProtectedRoute>
        } />

        {/* Government Routes */}
        <Route path="/government/*" element={
          <ProtectedRoute requiredRoles={["government"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<GovernmentDashboard />} />
              <Route path="policies" element={<GovernmentPolicies />} />
              <Route path="subsidies" element={<GovernmentSubsidies />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
            </Routes>
          </ProtectedRoute>
        } />

        {/* NGO Routes */}
        <Route path="/ngo/*" element={
          <ProtectedRoute requiredRoles={["ngo"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<NGODashboard />} />
              <Route path="programs" element={<NGOPrograms />} />
              <Route path="communities" element={<NGOCommunities />} />
              <Route path="funding" element={<NGOFunding />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
            </Routes>
          </ProtectedRoute>
        } />

        {/* Researcher Routes */}
        <Route path="/researcher/*" element={
          <ProtectedRoute requiredRoles={["researcher"]}>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<ResearcherDashboard />} />
              <Route path="studies" element={<ResearcherStudies />} />
              <Route path="data" element={<ResearcherData />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="lands" element={<LandList />} />
              <Route path="lands/:id" element={<LandDetail />} />
              <Route path="orders" element={<OrderList />} />
              <Route path="payments" element={<PaymentHistory />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
            </Routes>
          </ProtectedRoute>
        } />

        {/* Sector Routes - Accessible by all authenticated users */}
        <Route path="/sectors/*" element={
          <ProtectedRoute>
            <Routes>
              <Route path="fisheries" element={<FisheriesPage />} />
              <Route path="forestry" element={<ForestryPage />} />
              <Route path="agro-processing" element={<AgroProcessingPage />} />
            </Routes>
          </ProtectedRoute>
        } />
      </Route>

      {/* Fallback Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <I18nProvider>
        <ToastProvider>
          <Router>
            <ScrollToTop />
            <AppRoutes />
          </Router>
        </ToastProvider>
      </I18nProvider>
    </AuthProvider>
  );
}
