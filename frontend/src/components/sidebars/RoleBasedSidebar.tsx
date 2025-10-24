import React from 'react';
import { useAuth } from '../../context/AuthContext';

// Import role-specific sidebars
import AdminSidebar from './AdminSidebar';
import FarmerSidebar from './FarmerSidebar';
import SupervisorSidebar from './SupervisorSidebar';
import InvestorSidebar from './InvestorSidebar';
import BuyerSidebar from './BuyerSidebar';
import CooperativeSidebar from './CooperativeSidebar';
import GovernmentSidebar from './GovernmentSidebar';
import NGOSidebar from './NGOSidebar';
import ResearcherSidebar from './ResearcherSidebar';
import FMSSidebar from '../fms/FMSSidebar'; // Default sidebar for other roles

const RoleBasedSidebar: React.FC = () => {
  const { user, hasRole } = useAuth();

  // Return role-specific sidebar based on user role
  if (!user) {
    return null;
  }

  if (hasRole('admin')) {
    return <AdminSidebar />;
  }

  if (hasRole('farmer')) {
    return <FarmerSidebar />;
  }

  if (hasRole('supervisor')) {
    return <SupervisorSidebar />;
  }

  if (hasRole('investor')) {
    return <InvestorSidebar />;
  }

  if (hasRole('buyer')) {
    return <BuyerSidebar />;
  }

  if (hasRole('cooperative')) {
    return <CooperativeSidebar />;
  }

  if (hasRole('government')) {
    return <GovernmentSidebar />;
  }

  if (hasRole('ngo')) {
    return <NGOSidebar />;
  }

  if (hasRole('researcher')) {
    return <ResearcherSidebar />;
  }

  // For any other roles, use the enhanced FMSSidebar with role-based navigation
  return <FMSSidebar />;
};

export default RoleBasedSidebar;
