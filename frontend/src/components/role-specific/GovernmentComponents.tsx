import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { usePermissions } from '../../hooks/usePermissions';

// Policy Management Component
export const PolicyManagement: React.FC = () => {
  const { t } = useI18n();
  const { canManagePolicies } = usePermissions();
  const [policies] = useState([
    { id: 1, title: 'Agricultural Subsidy Policy 2024', status: 'Active', effectiveDate: '2024-01-01', beneficiaries: 1250, budget: '₦2.8B' },
    { id: 2, title: 'Land Use Regulation Update', status: 'Draft', effectiveDate: '2024-04-01', beneficiaries: 0, budget: '₦500M' },
    { id: 3, title: 'Environmental Compliance Standards', status: 'Review', effectiveDate: '2024-06-01', beneficiaries: 0, budget: '₦1.2B' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">📋</span>
          {t('dashboard.policyManagement')}
        </h3>
        {canManagePolicies && (
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
            Create Policy
          </button>
        )}
      </div>

      <div className="space-y-4">
        {policies.map((policy) => (
          <div key={policy.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{policy.title}</h4>
                <p className="text-sm text-gray-600">Effective: {policy.effectiveDate}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    policy.status === 'Active' ? 'bg-green-100 text-green-800' :
                    policy.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {policy.status}
                  </span>
                  <span className="text-sm text-gray-600">Beneficiaries: {policy.beneficiaries}</span>
                  <span className="text-sm text-gray-600">Budget: {policy.budget}</span>
                </div>
              </div>
              {canManagePolicies && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  {t('common.edit')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Project Oversight Component
export const ProjectOversight: React.FC = () => {
  const { t } = useI18n();
  const { canManageProjects } = usePermissions();
  const [projects] = useState([
    { id: 1, name: 'Rural Irrigation Initiative', region: 'Oromia', status: 'In Progress', progress: 65, budget: '₦1.5B', completion: '2024-12-31' },
    { id: 2, name: 'Food Security Program', region: 'Amhara', status: 'Planning', progress: 15, budget: '₦2.2B', completion: '2025-06-30' },
    { id: 3, name: 'Sustainable Agriculture Project', region: 'SNNP', status: 'Completed', progress: 100, budget: '₦800M', completion: '2024-01-15' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🏗️</span>
          {t('dashboard.projectOversight')}
        </h3>
        {canManageProjects && (
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Project
          </button>
        )}
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{project.name}</h4>
                <p className="text-sm text-gray-600">Region: {project.region}</p>
                <p className="text-sm text-gray-600">Budget: {project.budget}</p>
                <p className="text-sm text-gray-600">Completion: {project.completion}</p>
                <div className="mt-3">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        project.progress === 100 ? 'bg-green-500' :
                        project.progress >= 50 ? 'bg-blue-500' :
                        'bg-yellow-500'
                      }`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
              {canManageProjects && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium ml-4">
                  View Details
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Subsidy Management Component
export const SubsidyManagement: React.FC = () => {
  const { t } = useI18n();
  const { canManageSubsidies } = usePermissions();
  const [subsidies] = useState([
    { id: 1, type: 'Fertilizer Subsidy', amount: '₦500M', recipients: 2500, status: 'Distributed', date: '2024-01-15' },
    { id: 2, type: 'Seed Subsidy', amount: '₦300M', recipients: 1800, status: 'In Progress', date: '2024-02-01' },
    { id: 3, type: 'Equipment Subsidy', amount: '₦800M', recipients: 0, status: 'Planned', date: '2024-03-01' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">💸</span>
          {t('dashboard.subsidyManagement')}
        </h3>
        {canManageSubsidies && (
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Subsidy
          </button>
        )}
      </div>

      <div className="space-y-4">
        {subsidies.map((subsidy) => (
          <div key={subsidy.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{subsidy.type}</h4>
                <p className="text-sm text-gray-600">Amount: {subsidy.amount}</p>
                <p className="text-sm text-gray-600">Recipients: {subsidy.recipients}</p>
                <p className="text-sm text-gray-600">Date: {subsidy.date}</p>
                <div className="mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    subsidy.status === 'Distributed' ? 'bg-green-100 text-green-800' :
                    subsidy.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {subsidy.status}
                  </span>
                </div>
              </div>
              {canManageSubsidies && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Manage
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Compliance Monitoring Component
export const ComplianceMonitoring: React.FC = () => {
  const { t } = useI18n();
  const { canViewCompliance } = usePermissions();
  const [compliance] = useState([
    { id: 1, region: 'Oromia', farmers: 1250, compliant: 1180, nonCompliant: 70, complianceRate: 94.4 },
    { id: 2, region: 'Amhara', farmers: 980, compliant: 920, nonCompliant: 60, complianceRate: 93.9 },
    { id: 3, region: 'SNNP', farmers: 750, compliant: 680, nonCompliant: 70, complianceRate: 90.7 },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">🔍</span>
        {t('dashboard.complianceMonitoring')}
      </h3>
      
      <div className="space-y-4">
        {compliance.map((region) => (
          <div key={region.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{region.region} Region</h4>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{region.farmers}</div>
                    <div className="text-xs text-gray-600">Total Farmers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">{region.compliant}</div>
                    <div className="text-xs text-gray-600">Compliant</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">{region.nonCompliant}</div>
                    <div className="text-xs text-gray-600">Non-Compliant</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Compliance Rate</span>
                    <span>{region.complianceRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        region.complianceRate >= 95 ? 'bg-green-500' :
                        region.complianceRate >= 90 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${region.complianceRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              {canViewCompliance && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium ml-4">
                  View Details
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
