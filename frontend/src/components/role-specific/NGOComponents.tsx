import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { usePermissions } from '../../hooks/usePermissions';

// Program Management Component
export const ProgramManagement: React.FC = () => {
  const { t } = useI18n();
  const { canManagePrograms } = usePermissions();
  const [programs] = useState([
    { id: 1, name: 'Sustainable Agriculture Initiative', communities: 15, farmers: 450, status: 'Active', budget: '₦2.5M', startDate: '2023-06-01' },
    { id: 2, name: 'Climate Adaptation Program', communities: 8, farmers: 200, status: 'Planning', budget: '₦1.8M', startDate: '2024-04-01' },
    { id: 3, name: 'Women Empowerment Project', communities: 12, farmers: 300, status: 'Completed', budget: '₦1.2M', startDate: '2023-01-01' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🎯</span>
          {t('dashboard.programManagement')}
        </h3>
        {canManagePrograms && (
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Program
          </button>
        )}
      </div>

      <div className="space-y-4">
        {programs.map((program) => (
          <div key={program.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{program.name}</h4>
                <p className="text-sm text-gray-600">Started: {program.startDate}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Communities: {program.communities}</span>
                  <span className="text-sm text-gray-600">Farmers: {program.farmers}</span>
                  <span className="text-sm text-gray-600">Budget: {program.budget}</span>
                </div>
                <div className="mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    program.status === 'Active' ? 'bg-green-100 text-green-800' :
                    program.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {program.status}
                  </span>
                </div>
              </div>
              {canManagePrograms && (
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

// Community Outreach Component
export const CommunityOutreach: React.FC = () => {
  const { t } = useI18n();
  const { canManageCommunities } = usePermissions();
  const [communities] = useState([
    { id: 1, name: 'Addis Ababa Rural', population: 2500, farmers: 180, programs: 3, lastVisit: '2024-02-15', status: 'Active' },
    { id: 2, name: 'Oromia Central', population: 3200, farmers: 220, programs: 2, lastVisit: '2024-02-10', status: 'Active' },
    { id: 3, name: 'Amhara North', population: 1800, farmers: 120, programs: 1, lastVisit: '2024-01-28', status: 'Pending' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🏘️</span>
          {t('dashboard.communityOutreach')}
        </h3>
        {canManageCommunities && (
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
            Add Community
          </button>
        )}
      </div>

      <div className="space-y-4">
        {communities.map((community) => (
          <div key={community.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{community.name}</h4>
                <p className="text-sm text-gray-600">Population: {community.population}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Farmers: {community.farmers}</span>
                  <span className="text-sm text-gray-600">Programs: {community.programs}</span>
                  <span className="text-sm text-gray-600">Last Visit: {community.lastVisit}</span>
                </div>
                <div className="mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    community.status === 'Active' ? 'bg-green-100 text-green-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {community.status}
                  </span>
                </div>
              </div>
              {canManageCommunities && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Schedule Visit
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Training Programs Component
export const TrainingPrograms: React.FC = () => {
  const { t } = useI18n();
  const { canManageTraining } = usePermissions();
  const [trainings] = useState([
    { id: 1, title: 'Sustainable Farming Practices', participants: 45, date: '2024-03-15', duration: '3 days', status: 'Scheduled', location: 'Addis Ababa' },
    { id: 2, title: 'Climate Adaptation Techniques', participants: 32, date: '2024-02-28', duration: '2 days', status: 'Completed', location: 'Oromia' },
    { id: 3, title: 'Women in Agriculture', participants: 28, date: '2024-03-20', duration: '1 day', status: 'Scheduled', location: 'Amhara' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">📚</span>
          {t('dashboard.trainingPrograms')}
        </h3>
        {canManageTraining && (
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
            Schedule Training
          </button>
        )}
      </div>

      <div className="space-y-4">
        {trainings.map((training) => (
          <div key={training.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{training.title}</h4>
                <p className="text-sm text-gray-600">Date: {training.date}</p>
                <p className="text-sm text-gray-600">Location: {training.location}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Participants: {training.participants}</span>
                  <span className="text-sm text-gray-600">Duration: {training.duration}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    training.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {training.status}
                  </span>
                </div>
              </div>
              {canManageTraining && (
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

// Impact Assessment Component
export const ImpactAssessment: React.FC = () => {
  const { t } = useI18n();
  const { canViewImpact } = usePermissions();
  const [impacts] = useState([
    { id: 1, metric: 'Adoption of Sustainable Practices', baseline: 25, current: 85, improvement: '+240%', status: 'Excellent' },
    { id: 2, metric: 'Water Usage Reduction', baseline: 100, current: 60, improvement: '-40%', status: 'Good' },
    { id: 3, metric: 'Women Participation', baseline: 30, current: 60, improvement: '+100%', status: 'Excellent' },
    { id: 4, metric: 'Crop Yield Increase', baseline: 100, current: 135, improvement: '+35%', status: 'Good' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">📈</span>
        {t('dashboard.impactAssessment')}
      </h3>
      
      <div className="space-y-4">
        {impacts.map((impact) => (
          <div key={impact.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{impact.metric}</h4>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-600">{impact.baseline}%</div>
                    <div className="text-xs text-gray-600">Baseline</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{impact.current}%</div>
                    <div className="text-xs text-gray-600">Current</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-lg font-bold ${
                      impact.improvement.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {impact.improvement}
                    </div>
                    <div className="text-xs text-gray-600">Change</div>
                  </div>
                </div>
                <div className="mt-3">
                  <span className={`text-xs px-2 py-1 rounded ${
                    impact.status === 'Excellent' ? 'bg-green-100 text-green-800' :
                    impact.status === 'Good' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {impact.status}
                  </span>
                </div>
              </div>
              {canViewImpact && (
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
