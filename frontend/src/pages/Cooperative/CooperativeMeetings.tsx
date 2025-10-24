import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Meeting {
  id: string;
  title: string;
  type: 'board' | 'general' | 'project' | 'emergency';
  date: string;
  time: string;
  location: string;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  attendees: string[];
  agenda: string[];
  minutes?: string;
  decisions?: string[];
}

const CooperativeMeetings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/cooperative/meetings');
      
      if (response.success && response.data) {
        setMeetings(response.data);
      } else {
        // Fallback to mock data
        setMeetings([
          {
            id: '1',
            title: 'Monthly Board Meeting',
            type: 'board',
            date: '2024-01-25',
            time: '10:00 AM',
            location: 'Cooperative Office',
            status: 'scheduled',
            attendees: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'],
            agenda: ['Financial Review', 'Member Applications', 'Equipment Purchase', 'Market Strategy']
          },
          {
            id: '2',
            title: 'General Assembly',
            type: 'general',
            date: '2024-02-15',
            time: '2:00 PM',
            location: 'Community Center',
            status: 'scheduled',
            attendees: ['All Members'],
            agenda: ['Annual Report', 'Election of Officers', 'Budget Approval', 'Policy Changes']
          },
          {
            id: '3',
            title: 'Irrigation Project Review',
            type: 'project',
            date: '2024-01-20',
            time: '9:00 AM',
            location: 'Project Site',
            status: 'completed',
            attendees: ['Project Team', 'Board Members'],
            agenda: ['Progress Report', 'Budget Review', 'Timeline Update'],
            minutes: 'Project is on track. Budget approved for additional equipment.',
            decisions: ['Approve additional funding', 'Extend timeline by 2 weeks']
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching meetings:', error);
      // Set empty array on error
      setMeetings([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meeting.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || meeting.type === filterType;
    const matchesStatus = filterStatus === 'all' || meeting.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'board': return '👥';
      case 'general': return '🏛️';
      case 'project': return '🚀';
      case 'emergency': return '🚨';
      default: return '📅';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded-lg w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-white/20 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Cooperative Meetings
          </h1>
          <p className="text-gray-600 text-lg">
            Schedule and manage cooperative meetings and assemblies
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search meetings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="board">Board Meeting</option>
                <option value="general">General Assembly</option>
                <option value="project">Project Meeting</option>
                <option value="emergency">Emergency Meeting</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <button
              onClick={() => console.log('Schedule meeting modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              Schedule Meeting
            </button>
          </div>
        </div>

        {/* Meetings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeetings.map((meeting) => (
            <div
              key={meeting.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(meeting.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{meeting.title}</h3>
                    <p className="text-sm text-gray-600 capitalize">{meeting.type} Meeting</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(meeting.status)}`}>
                  {meeting.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-800">{new Date(meeting.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Time:</span>
                  <span className="text-gray-800">{meeting.time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800">{meeting.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Attendees:</span>
                  <span className="text-gray-800">{meeting.attendees.length}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Agenda:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {meeting.agenda.slice(0, 3).map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                      {item}
                    </li>
                  ))}
                  {meeting.agenda.length > 3 && (
                    <li className="text-orange-600 text-xs">+{meeting.agenda.length - 3} more items</li>
                  )}
                </ul>
              </div>

              {meeting.minutes && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Minutes:</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{meeting.minutes}</p>
                </div>
              )}

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm">
                  View Details
                </button>
                {meeting.status === 'scheduled' && (
                  <button className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm">
                    Start Meeting
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredMeetings.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No meetings found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CooperativeMeetings;
