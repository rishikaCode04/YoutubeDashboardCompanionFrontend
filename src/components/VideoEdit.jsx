import React, { useState, useEffect } from 'react';
import { Save, Edit, X } from 'lucide-react';
import { updateVideo } from '../services/api';
import toast from 'react-hot-toast';

const VideoEdit = ({ videoId, videoData, onUpdate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (videoData) {
      setTitle(videoData.items?.[0]?.snippet?.title || '');
      setDescription(videoData.items?.[0]?.snippet?.description || '');
      setHasChanges(false);
    }
  }, [videoData]);

  useEffect(() => {
    if (videoData) {
      const titleChanged = title !== (videoData.items?.[0]?.snippet?.title || '');
      const descChanged = description !== (videoData.items?.[0]?.snippet?.description || '');
      setHasChanges(titleChanged || descChanged);
    }
  }, [title, description, videoData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hasChanges) return;

    setLoading(true);
    try {
      await updateVideo(videoId, title, description);
      toast.success('Video updated successfully');
      
      // Update local video data
      const updatedVideoData = {
        ...videoData,
        items: [{
          ...videoData.items?.[0],
          snippet: {
            ...videoData.items?.[0]?.snippet,
            title,
            description
          }
        }]
      };
      onUpdate(updatedVideoData);
      setHasChanges(false);
    } catch (error) {
      toast.error('Failed to update video');
      console.error('Error updating video:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (videoData) {
      setTitle(videoData.items?.[0]?.snippet?.title || '');
      setDescription(videoData.items?.[0]?.snippet?.description || '');
      setHasChanges(false);
    }
  };

  if (!videoData) {
    return (
      <div className="p-6 text-center text-gray-500">
        <Edit className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Load a video to edit its details</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <Edit className="h-5 w-5" />
          <span>Edit Video Details</span>
        </h2>
        {hasChanges && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-orange-600">Unsaved changes</span>
            <div className="h-2 w-2 bg-orange-500 rounded-full"></div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter video title"
            maxLength={100}
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">
              YouTube title limit: 100 characters
            </span>
            <span className={`text-xs ${title.length > 90 ? 'text-red-500' : 'text-gray-500'}`}>
              {title.length}/100
            </span>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={12}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            placeholder="Enter video description"
            maxLength={5000}
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">
              YouTube description limit: 5,000 characters
            </span>
            <span className={`text-xs ${description.length > 4500 ? 'text-red-500' : 'text-gray-500'}`}>
              {description.length}/5,000
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-gray-500">
            Video ID: {videoId}
          </div>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={!hasChanges}
              className="flex items-center space-x-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
            >
              <X className="h-4 w-4" />
              <span>Reset</span>
            </button>
            
            <button
              type="submit"
              disabled={!hasChanges || loading}
              className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition duration-200"
            >
              <Save className="h-4 w-4" />
              <span>{loading ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Preview Section */}
      <div className="mt-8 pt-6 border-t">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex space-x-4">
            <div className="flex-shrink-0">
              <img
                src={videoData.items?.[0]?.snippet?.thumbnails?.high?.url || 'https://via.placeholder.com/128x72?text=No+Thumbnail'}
                alt="Video thumbnail"
                className="w-32 h-18 object-cover rounded"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-900 truncate">
                {title || 'Untitled Video'}
              </h4>
              <p className="text-sm text-gray-600 mt-1 line-clamp-3">
                {description || 'No description'}
              </p>
              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                <span>{videoData.items?.[0]?.statistics?.viewCount?.toLocaleString() || '0'} views</span>
                <span>{videoData.items?.[0]?.snippet?.publishedAt ? new Date(videoData.items[0].snippet.publishedAt).toLocaleDateString() : 'Unknown date'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoEdit; 