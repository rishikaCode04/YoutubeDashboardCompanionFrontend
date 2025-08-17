import React, { useState, useEffect } from 'react';
import { Activity, Filter, Calendar, User, CheckCircle, XCircle } from 'lucide-react';
import { getLogs } from '../services/api';
import toast from 'react-hot-toast';

const ActivityLog = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const response = await getLogs();
      setLogs(response.logs || []);
    } catch (error) {
      toast.error('Failed to load activity logs');
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getEventIcon = (eventType) => {
    if (eventType.includes('GET')) return <User className="h-4 w-4 text-blue-500" />;
    if (eventType.includes('POST')) return <CheckCircle className="h-4 w-4 text-green-500" />;
    if (eventType.includes('PUT') || eventType.includes('PATCH')) return <Activity className="h-4 w-4 text-yellow-500" />;
    if (eventType.includes('DELETE')) return <XCircle className="h-4 w-4 text-red-500" />;
    return <Activity className="h-4 w-4 text-gray-500" />;
  };

  const getStatusBadge = (status) => {
    if (status === 'success') {
      return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Success</span>;
    }
    return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Error</span>;
  };

  const formatEventType = (eventType) => {
    // Convert "GET /api/video/123" to more readable format
    const parts = eventType.split(' ');
    const method = parts[0];
    const path = parts[1];
    
    if (path?.includes('/api/video/')) {
      if (method === 'GET') return 'View Video Details';
      if (method === 'PATCH') return 'Update Video';
    }
    if (path?.includes('/api/comments/')) {
      if (method === 'GET') return 'Load Comments';
      if (method === 'POST') return 'Add Comment';
      if (method === 'DELETE') return 'Delete Comment';
    }
    if (path?.includes('/api/notes/')) {
      if (method === 'GET') return 'Load Notes';
      if (method === 'POST') return 'Create Note';
      if (method === 'PATCH') return 'Update Note';
      if (method === 'DELETE') return 'Delete Note';
    }
    
    return eventType;
  };

  if (loading && logs.length === 0) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="bg-gray-300 h-8 w-8 rounded-full"></div>
              <div className="flex-1">
                <div className="bg-gray-300 h-4 rounded w-1/2 mb-2"></div>
                <div className="bg-gray-300 h-3 rounded w-1/4"></div>
              </div>
              <div className="bg-gray-300 h-6 w-16 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <Activity className="h-5 w-5" />
          <span>Activity Log</span>
        </h2>
        <button
          onClick={fetchLogs}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          Refresh
        </button>
      </div>

      {/* Activity Timeline */}
      <div className="space-y-4">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start space-x-4 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition duration-200">
            <div className="flex-shrink-0 mt-1">
              {getEventIcon(log.action)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-medium text-gray-900">
                  {formatEventType(log.action)}
                </h3>
                {getStatusBadge(log.status || 'success')}
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>
                    {new Date(log.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </span>
                </div>
                {log.ip && (
                  <span>IP: {log.ip}</span>
                )}
              </div>
              
              {log.payload && (
                <div className="mt-2">
                  <details className="group">
                    <summary className="cursor-pointer text-xs text-blue-600 hover:text-blue-700">
                      View Details
                    </summary>
                    <div className="mt-2 p-3 bg-gray-50 rounded text-xs font-mono">
                      <pre className="whitespace-pre-wrap break-all">
                        {JSON.stringify(log.payload, null, 2)}
                      </pre>
                    </div>
                  </details>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {logs.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-500">
          <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No activity logs found</p>
        </div>
      )}
    </div>
  );
};

export default ActivityLog; 