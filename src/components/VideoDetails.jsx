import React, { useState, useEffect } from 'react';
import { Eye, Heart, MessageSquare, Calendar, Globe } from 'lucide-react';
import { getVideoDetails } from '../services/api';
import toast from 'react-hot-toast';

const VideoDetails = ({ videoId, onVideoDataLoad }) => {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (videoId) {
      fetchVideoDetails();
    }
  }, [videoId]);

  const fetchVideoDetails = async () => {
    setLoading(true);
    try {
      const videoData = await getVideoDetails(videoId);
      setVideo(videoData);
      onVideoDataLoad(videoData);
      toast.success('Video details loaded successfully');
    } catch (error) {
      toast.error('Failed to load video details');
      console.error('Error fetching video:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
          <div className="bg-gray-300 h-6 rounded mb-2"></div>
          <div className="bg-gray-300 h-4 rounded mb-4"></div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-300 h-16 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="p-8 text-center text-gray-500">
        <p>No video data available</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video Thumbnail */}
        <div className="lg:col-span-1">
          <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={video.items?.[0]?.snippet?.thumbnails?.high?.url || 'https://via.placeholder.com/480x360?text=No+Thumbnail'}
              alt={video.items?.[0]?.snippet?.title || 'Video thumbnail'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Video Info */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {video.items?.[0]?.snippet?.title || 'Untitled Video'}
          </h2>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{video.items?.[0]?.snippet?.publishedAt ? new Date(video.items[0].snippet.publishedAt).toLocaleDateString() : 'Unknown date'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Globe className="h-4 w-4" />
              <span className="capitalize">{video.items?.[0]?.status?.privacyStatus || 'Unknown'}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Views</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {video.items?.[0]?.statistics?.viewCount?.toLocaleString() || '0'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-600">Likes</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {video.items?.[0]?.statistics?.likeCount?.toLocaleString() || '0'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">Comments</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {video.items?.[0]?.statistics?.commentCount?.toLocaleString() || '0'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
            <div className="bg-gray-50 p-4 rounded-lg max-h-40 overflow-y-auto">
              <p className="text-gray-700 whitespace-pre-wrap text-sm">
                {video.items?.[0]?.snippet?.description || 'No description available'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 text-xs text-gray-500">
        Video ID: {videoId}
      </div>
    </div>
  );
};

export default VideoDetails; 