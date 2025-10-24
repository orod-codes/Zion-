import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

interface Activity {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  description: string;
  timestamp: string;
  user?: string;
  icon?: React.ReactNode;
}

interface MemberDistribution {
  category: string;
  count: number;
  percentage: number;
}

interface SalesTrend {
  month: string;
  amount: number;
}

interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  type: string;
}

interface DashboardData {
  totalMembers: number;
  collectiveSales: number;
  sharedResources: number;
  activeProjects: number;
  membersGrowth: number;
  salesGrowth: number;
  resourcesGrowth: number;
  projectsGrowth: number;
  recentActivities: Activity[];
  memberDistribution: MemberDistribution[];
  salesTrends: SalesTrend[];
  upcomingMeetings: Meeting[];
}

const CooperativeDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    totalMembers: 0,
    collectiveSales: 0,
    sharedResources: 0,
    activeProjects: 0,
    membersGrowth: 0,
    salesGrowth: 0,
    resourcesGrowth: 0,
    projectsGrowth: 0,
    recentActivities: [],
    memberDistribution: [],
    salesTrends: [],
    upcomingMeetings: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Simulate API call - replace with actual API endpoint
      const response = await fmsApiService.get('/cooperative/dashboard');
      
      if (response.success && response.data) {
        setDashboardData(response.data as DashboardData);
      } else {
        // Fallback to mock data
        setDashboardData({
          totalMembers: 156,
          collectiveSales: 2450000,
          sharedResources: 12,
          activeProjects: 8,
          membersGrowth: 15.2,
          salesGrowth: 22.8,
          resourcesGrowth: 8.5,
          projectsGrowth: 12.3,
          recentActivities: [
            {
              id: '1',
              type: 'success' as const,
              title: 'Monthly cooperative meeting completed',
              description: 'All members attended and decisions were made',
              timestamp: '1 hour ago'
            },
            {
              id: '2',
              type: 'success' as const,
              title: 'Collective harvest sale completed',
              description: 'Successfully sold 500kg of produce',
              timestamp: '3 hours ago'
            },
            {
              id: '3',
              type: 'info' as const,
              title: 'New irrigation project approved',
              description: 'Project funding approved by board',
              timestamp: '1 day ago'
            }
          ],
          memberDistribution: [
            { category: 'Farmers', count: 120, percentage: 77 },
            { category: 'Processors', count: 20, percentage: 13 },
            { category: 'Traders', count: 16, percentage: 10 }
          ],
          salesTrends: [
            { month: 'Jan', amount: 180000 },
            { month: 'Feb', amount: 200000 },
            { month: 'Mar', amount: 220000 },
            { month: 'Apr', amount: 240000 },
            { month: 'May', amount: 260000 },
            { month: 'Jun', amount: 280000 }
          ],
          upcomingMeetings: [
            {
              id: 1,
              title: 'Board Meeting',
              date: '2024-01-18',
              time: '10:00 AM',
              type: 'board'
            },
            {
              id: 2,
              title: 'General Assembly',
              date: '2024-01-25',
              time: '2:00 PM',
              type: 'general'
            },
            {
              id: 3,
              title: 'Project Review Meeting',
              date: '2024-02-01',
              time: '9:00 AM',
              type: 'project'
            }
          ]
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set fallback data on error
      setDashboardData({
        totalMembers: 156,
        collectiveSales: 2450000,
        sharedResources: 12,
        activeProjects: 8,
        membersGrowth: 15.2,
        salesGrowth: 22.8,
        resourcesGrowth: 8.5,
        projectsGrowth: 12.3,
        recentActivities: [],
        memberDistribution: [],
        salesTrends: [],
        upcomingMeetings: []
      });
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      title: 'Total Members',
      value: dashboardData.totalMembers.toString(),
      change: { value: dashboardData.membersGrowth, type: 'increase' as const },
      icon: '👥',
      description: 'Active cooperative members'
    },
    {
      title: 'Collective Sales',
      value: `₦${(dashboardData.collectiveSales / 1000000).toFixed(1)}M`,
      change: { value: dashboardData.salesGrowth, type: 'increase' as const },
      icon: '💰',
      description: 'Total sales this year'
    },
    {
      title: 'Shared Resources',
      value: dashboardData.sharedResources.toString(),
      change: { value: dashboardData.resourcesGrowth, type: 'increase' as const },
      icon: '🚜',
      description: 'Shared equipment & tools'
    },
    {
      title: 'Active Projects',
      value: dashboardData.activeProjects.toString(),
      change: { value: dashboardData.projectsGrowth, type: 'increase' as const },
      icon: '🏗️',
      description: 'Ongoing cooperative projects'
    }
  ];

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded-lg w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-white/20 rounded-xl"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-96 bg-white/20 rounded-xl"></div>
              <div className="h-96 bg-white/20 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Cooperative Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your cooperative members, sales, and shared resources
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              icon={metric.icon}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Member Distribution Chart */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Member Distribution</h3>
            <ChartWidget title="Member Distribution">
              <div className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800 mb-2">
                    {dashboardData.memberDistribution.reduce((sum, member) => sum + member.count, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Total Members</div>
                  <div className="mt-4 space-y-2">
                    {dashboardData.memberDistribution.map((member, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{member.category}</span>
                        <span className="text-sm font-medium text-gray-800">{member.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ChartWidget>
          </div>

          {/* Sales Trends Chart */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Collective Sales Trends</h3>
            <ChartWidget title="Sales Trends">
              <div className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800 mb-2">
                    ₦{(dashboardData.salesTrends.reduce((sum, item) => sum + item.amount, 0) / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-sm text-gray-600">Total Sales</div>
                  <div className="mt-4 space-y-2">
                    {dashboardData.salesTrends.slice(-3).map((trend, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{trend.month}</span>
                        <span className="text-sm font-medium text-gray-800">₦{(trend.amount / 1000).toFixed(0)}K</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ChartWidget>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activities</h3>
            <ActivityFeed title="Recent Activities" activities={dashboardData.recentActivities} />
          </div>

          {/* Upcoming Meetings */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Meetings</h3>
            <div className="space-y-4">
              {dashboardData.upcomingMeetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-white/30"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">{meeting.title}</h4>
                    <p className="text-sm text-gray-600">{meeting.date} at {meeting.time}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      meeting.type === 'board'
                        ? 'bg-purple-100 text-purple-800'
                        : meeting.type === 'general'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {meeting.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/cooperative/members"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">👥</span>
              Manage Members
            </Link>
            <Link
              to="/cooperative/sales"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">💰</span>
              Record Sales
            </Link>
            <Link
              to="/cooperative/resources"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">🚜</span>
              Shared Resources
            </Link>
            <Link
              to="/cooperative/meetings"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">📅</span>
              Schedule Meeting
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CooperativeDashboard;