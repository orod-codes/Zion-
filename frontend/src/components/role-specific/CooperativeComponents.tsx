import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { usePermissions } from '../../hooks/usePermissions';

// Member Management Component
export const MemberManagement: React.FC = () => {
  const { t } = useI18n();
  const { canManageCooperativeMembers } = usePermissions();
  const [members, setMembers] = useState([
    { id: 1, name: 'Ahmed Hassan', joinDate: '2023-01-15', status: 'Active', contribution: '₦50,000', role: 'Member' },
    { id: 2, name: 'Fatima Ali', joinDate: '2023-03-20', status: 'Active', contribution: '₦75,000', role: 'Board Member' },
    { id: 3, name: 'Mohamed Ibrahim', joinDate: '2023-02-10', status: 'Pending', contribution: '₦25,000', role: 'Member' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">👥</span>
          {t('dashboard.memberManagement')}
        </h3>
        {canManageCooperativeMembers && (
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
            {t('common.add')} Member
          </button>
        )}
      </div>

      <div className="space-y-4">
        {members.map((member) => (
          <div key={member.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{member.name}</h4>
                <p className="text-sm text-gray-600">Joined: {member.joinDate}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    member.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {member.status}
                  </span>
                  <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-800">
                    {member.role}
                  </span>
                  <span className="text-sm text-gray-600">Contribution: {member.contribution}</span>
                </div>
              </div>
              {canManageCooperativeMembers && (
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

// Resource Sharing Component
export const ResourceSharing: React.FC = () => {
  const { t } = useI18n();
  const { canManageCooperativeResources } = usePermissions();
  const [resources] = useState([
    { id: 1, name: 'Tractor', owner: 'Ahmed Hassan', status: 'Available', location: 'Field A', nextUser: 'Fatima Ali' },
    { id: 2, name: 'Irrigation System', owner: 'Cooperative', status: 'In Use', location: 'Field B', nextUser: 'Mohamed Ibrahim' },
    { id: 3, name: 'Storage Facility', owner: 'Cooperative', status: 'Maintenance', location: 'Central', nextUser: 'Available' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🤝</span>
          {t('dashboard.resourceSharing')}
        </h3>
        {canManageCooperativeResources && (
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
            Manage Resources
          </button>
        )}
      </div>

      <div className="space-y-4">
        {resources.map((resource) => (
          <div key={resource.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{resource.name}</h4>
                <p className="text-sm text-gray-600">Owner: {resource.owner}</p>
                <p className="text-sm text-gray-600">Location: {resource.location}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    resource.status === 'Available' ? 'bg-green-100 text-green-800' :
                    resource.status === 'In Use' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {resource.status}
                  </span>
                  <span className="text-sm text-gray-600">Next: {resource.nextUser}</span>
                </div>
              </div>
              {canManageCooperativeResources && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Schedule
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Collective Harvest Component
export const CollectiveHarvest: React.FC = () => {
  const { t } = useI18n();
  const [harvests] = useState([
    { id: 1, crop: 'Maize', totalYield: '45 tons', members: 12, date: '2024-01-15', status: 'Completed' },
    { id: 2, crop: 'Wheat', totalYield: '38 tons', members: 10, date: '2024-02-01', status: 'In Progress' },
    { id: 3, crop: 'Teff', totalYield: '22 tons', members: 8, date: '2024-02-15', status: 'Scheduled' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">🌾</span>
        {t('dashboard.collectiveHarvest')}
      </h3>
      
      <div className="space-y-4">
        {harvests.map((harvest) => (
          <div key={harvest.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{harvest.crop} Harvest</h4>
                <p className="text-sm text-gray-600">Date: {harvest.date}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Yield: {harvest.totalYield}</span>
                  <span className="text-sm text-gray-600">Members: {harvest.members}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    harvest.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    harvest.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {harvest.status}
                  </span>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Cooperative Meetings Component
export const CooperativeMeetings: React.FC = () => {
  const { t } = useI18n();
  const { canManageCooperativeMeetings } = usePermissions();
  const [meetings] = useState([
    { id: 1, title: 'Monthly General Assembly', date: '2024-03-15', time: '10:00 AM', attendees: 45, status: 'Scheduled' },
    { id: 2, title: 'Board Meeting', date: '2024-03-10', time: '2:00 PM', attendees: 7, status: 'Completed' },
    { id: 3, title: 'Training Session', date: '2024-03-20', time: '9:00 AM', attendees: 25, status: 'Scheduled' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">📅</span>
          {t('dashboard.cooperativeMeetings')}
        </h3>
        {canManageCooperativeMeetings && (
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
            Schedule Meeting
          </button>
        )}
      </div>

      <div className="space-y-4">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{meeting.title}</h4>
                <p className="text-sm text-gray-600">{meeting.date} at {meeting.time}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-600">Attendees: {meeting.attendees}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    meeting.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {meeting.status}
                  </span>
                </div>
              </div>
              {canManageCooperativeMeetings && (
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
