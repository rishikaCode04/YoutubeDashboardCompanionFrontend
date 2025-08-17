import React, { useState } from 'react';
import { LogOut, Youtube, Settings, FileText, MessageSquare, Activity } from 'lucide-react';
import VideoDetails from './VideoDetails';
import Comments from './Comments';
import VideoEdit from './VideoEdit';
import Notes from './Notes';
import ActivityLog from './ActivityLog';
import { logout } from '../services/api';
import toast from 'react-hot-toast';

const Dashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('video');
  const [videoId, setVideoId] = useState('');
  const [videoData, setVideoData] = useState(null);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.reload();
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const tabs = [
    { id: 'video', name: 'Video Details', icon: Youtube },
    { id: 'comments', name: 'Comments', icon: MessageSquare },
    { id: 'edit', name: 'Edit Video', icon: Settings },
    { id: 'notes', name: 'Notes', icon: FileText },
    { id: 'logs', name: 'Activity Log', icon: Activity }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Youtube className="h-8 w-8 text-red-600" />
              <h1 className="text-xl font-semibold text-gray-900">
                YouTube Companion
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img
                  src={user.picture}
                  alt={user.name}
                  className="h-8 w-8 rounded-full"
                />
                <span className="text-sm font-medium text-gray-700">
                  {user.name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Video ID Input */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Enter Video ID or URL
            </h2>
            <div className="flex space-x-4">
              <input
                type="text"
                value={videoId}
                onChange={(e) => setVideoId(e.target.value)}
                placeholder="YouTube Video ID or URL (e.g., dQw4w9WgXcQ)"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <button
                onClick={() => {
                  let id = videoId;
                  
                  // Handle different YouTube URL formats
                  if (videoId.includes('youtube.com/watch?v=')) {
                    id = videoId.split('watch?v=')[1].split('&')[0];
                  } else if (videoId.includes('youtube.com/shorts/')) {
                    id = videoId.split('shorts/')[1].split('?')[0];
                  } else if (videoId.includes('youtu.be/')) {
                    id = videoId.split('youtu.be/')[1].split('?')[0];
                  } else if (videoId.includes('youtube.com/embed/')) {
                    id = videoId.split('embed/')[1].split('?')[0];
                  }
                  
                  setVideoId(id);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200"
              >
                Load Video
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-red-500 text-red-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow">
          {videoId && (
            <>
              {activeTab === 'video' && (
                <VideoDetails 
                  videoId={videoId} 
                  onVideoDataLoad={setVideoData} 
                />
              )}
              {activeTab === 'comments' && (
                <Comments videoId={videoId} />
              )}
              {activeTab === 'edit' && (
                <VideoEdit 
                  videoId={videoId} 
                  videoData={videoData} 
                  onUpdate={setVideoData}
                />
              )}
              {activeTab === 'notes' && (
                <Notes videoId={videoId} />
              )}
              {activeTab === 'logs' && (
                <ActivityLog />
              )}
            </>
          )}
          {!videoId && (
            <div className="p-8 text-center text-gray-500">
              <Youtube className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <p>Enter a YouTube video ID or URL to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 