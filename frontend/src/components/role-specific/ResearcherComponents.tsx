import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { usePermissions } from '../../hooks/usePermissions';

// Research Studies Component
export const ResearchStudies: React.FC = () => {
  const { t } = useI18n();
  const { canManageStudies } = usePermissions();
  const [studies] = useState([
    { id: 1, title: 'Crop Yield Optimization Study', status: 'Active', startDate: '2024-01-15', duration: '12 months', participants: 150, progress: 65 },
    { id: 2, title: 'Soil Health Analysis', status: 'Data Collection', startDate: '2024-02-01', duration: '8 months', participants: 80, progress: 40 },
    { id: 3, title: 'Climate Adaptation Research', status: 'Planning', startDate: '2024-04-01', duration: '18 months', participants: 200, progress: 10 },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🔬</span>
          {t('dashboard.researchStudies')}
        </h3>
        {canManageStudies && (
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Study
          </button>
        )}
      </div>

      <div className="space-y-4">
        {studies.map((study) => (
          <div key={study.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{study.title}</h4>
                <p className="text-sm text-gray-600">Started: {study.startDate}</p>
                <p className="text-sm text-gray-600">Duration: {study.duration}</p>
                <p className="text-sm text-gray-600">Participants: {study.participants}</p>
                <div className="mt-3">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{study.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        study.progress >= 80 ? 'bg-green-500' :
                        study.progress >= 50 ? 'bg-blue-500' :
                        'bg-yellow-500'
                      }`}
                      style={{ width: `${study.progress}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    study.status === 'Active' ? 'bg-green-100 text-green-800' :
                    study.status === 'Data Collection' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {study.status}
                  </span>
                </div>
              </div>
              {canManageStudies && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium ml-4">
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

// Data Collection Component
export const DataCollection: React.FC = () => {
  const { t } = useI18n();
  const { canManageData } = usePermissions();
  const [dataSets] = useState([
    { id: 1, name: 'Soil Composition Data', records: 1250, lastUpdate: '2024-02-15', status: 'Active', type: 'Environmental' },
    { id: 2, name: 'Crop Yield Measurements', records: 890, lastUpdate: '2024-02-14', status: 'Active', type: 'Agricultural' },
    { id: 3, name: 'Weather Patterns', records: 2100, lastUpdate: '2024-02-15', status: 'Active', type: 'Meteorological' },
    { id: 4, name: 'Farmer Survey Responses', records: 450, lastUpdate: '2024-02-10', status: 'Completed', type: 'Survey' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">📊</span>
          {t('dashboard.dataCollection')}
        </h3>
        {canManageData && (
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Dataset
          </button>
        )}
      </div>

      <div className="space-y-4">
        {dataSets.map((dataSet) => (
          <div key={dataSet.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{dataSet.name}</h4>
                <p className="text-sm text-gray-600">Type: {dataSet.type}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Records: {dataSet.records}</span>
                  <span className="text-sm text-gray-600">Updated: {dataSet.lastUpdate}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    dataSet.status === 'Active' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {dataSet.status}
                  </span>
                </div>
              </div>
              {canManageData && (
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                    Export
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Field Trials Component
export const FieldTrials: React.FC = () => {
  const { t } = useI18n();
  const [trials] = useState([
    { id: 1, name: 'Maize Variety Comparison', location: 'Field A', startDate: '2024-01-15', duration: '6 months', status: 'In Progress', treatments: 4 },
    { id: 2, name: 'Fertilizer Effectiveness Study', location: 'Field B', startDate: '2024-02-01', duration: '4 months', status: 'Active', treatments: 3 },
    { id: 3, name: 'Irrigation Method Comparison', location: 'Field C', startDate: '2024-01-20', duration: '8 months', status: 'Data Collection', treatments: 2 },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">🌾</span>
        {t('dashboard.fieldTrials')}
      </h3>
      
      <div className="space-y-4">
        {trials.map((trial) => (
          <div key={trial.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{trial.name}</h4>
                <p className="text-sm text-gray-600">Location: {trial.location}</p>
                <p className="text-sm text-gray-600">Started: {trial.startDate}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Duration: {trial.duration}</span>
                  <span className="text-sm text-gray-600">Treatments: {trial.treatments}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    trial.status === 'Active' ? 'bg-green-100 text-green-800' :
                    trial.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {trial.status}
                  </span>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View Results
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Publications Component
export const Publications: React.FC = () => {
  const { t } = useI18n();
  const { canPublishResearch } = usePermissions();
  const [publications] = useState([
    { id: 1, title: 'Optimizing Maize Yield in Ethiopian Highlands', journal: 'Agricultural Research Journal', status: 'Published', date: '2024-01-15', citations: 12 },
    { id: 2, title: 'Soil Health Assessment in Smallholder Farms', journal: 'Soil Science International', status: 'Under Review', date: '2024-02-01', citations: 0 },
    { id: 3, title: 'Climate Adaptation Strategies for Ethiopian Agriculture', journal: 'Climate Change Research', status: 'Draft', date: '2024-02-15', citations: 0 },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">📄</span>
          {t('dashboard.publications')}
        </h3>
        {canPublishResearch && (
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Publication
          </button>
        )}
      </div>

      <div className="space-y-4">
        {publications.map((publication) => (
          <div key={publication.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{publication.title}</h4>
                <p className="text-sm text-gray-600">Journal: {publication.journal}</p>
                <p className="text-sm text-gray-600">Date: {publication.date}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Citations: {publication.citations}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    publication.status === 'Published' ? 'bg-green-100 text-green-800' :
                    publication.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {publication.status}
                  </span>
                </div>
              </div>
              {canPublishResearch && (
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                    Download
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Research Collaborations Component
export const ResearchCollaborations: React.FC = () => {
  const { t } = useI18n();
  const { canCollaborate } = usePermissions();
  const [collaborations] = useState([
    { id: 1, partner: 'Ethiopian Agricultural Research Institute', project: 'Crop Improvement Program', status: 'Active', startDate: '2023-06-01', funding: '₦5M' },
    { id: 2, partner: 'International Center for Agricultural Research', project: 'Climate Adaptation Study', status: 'Planning', startDate: '2024-04-01', funding: '₦3.5M' },
    { id: 3, partner: 'Local University Research Center', project: 'Soil Health Assessment', status: 'Completed', startDate: '2023-01-01', funding: '₦2M' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🤝</span>
          {t('dashboard.collaborations')}
        </h3>
        {canCollaborate && (
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
            New Collaboration
          </button>
        )}
      </div>

      <div className="space-y-4">
        {collaborations.map((collaboration) => (
          <div key={collaboration.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{collaboration.partner}</h4>
                <p className="text-sm text-gray-600">Project: {collaboration.project}</p>
                <p className="text-sm text-gray-600">Started: {collaboration.startDate}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Funding: {collaboration.funding}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    collaboration.status === 'Active' ? 'bg-green-100 text-green-800' :
                    collaboration.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {collaboration.status}
                  </span>
                </div>
              </div>
              {canCollaborate && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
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
