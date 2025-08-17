import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Helper function to clean video ID from various YouTube URL formats
const cleanVideoId = (videoId) => {
  if (!videoId) return videoId;
  
  // If it's already just an ID (no URL), return as is
  if (!videoId.includes('youtube.com') && !videoId.includes('youtu.be')) {
    return videoId;
  }
  
  // Handle different YouTube URL formats
  if (videoId.includes('youtube.com/watch?v=')) {
    return videoId.split('watch?v=')[1].split('&')[0];
  } else if (videoId.includes('youtube.com/shorts/')) {
    return videoId.split('shorts/')[1].split('?')[0];
  } else if (videoId.includes('youtu.be/')) {
    return videoId.split('youtu.be/')[1].split('?')[0];
  } else if (videoId.includes('youtube.com/embed/')) {
    return videoId.split('embed/')[1].split('?')[0];
  }
  
  return videoId;
};

export const checkAuth = () => api.get('/api/me').then(res => res.data);
export const logout = () => api.post('/api/auth/logout').then(res => res.data);

export const getVideoDetails = (videoId) => 
  api.get(`/api/video/${cleanVideoId(videoId)}`).then(res => res.data);

export const updateVideo = (videoId, title, description) =>
  api.patch(`/api/video/${cleanVideoId(videoId)}`, { title, description }).then(res => res.data);

export const getComments = (videoId) =>
  api.get(`/api/video/${cleanVideoId(videoId)}/comments`).then(res => res.data);

export const addComment = (videoId, text) =>
  api.post(`/api/video/${cleanVideoId(videoId)}/comments`, { text }).then(res => res.data);

export const replyToComment = (videoId, commentId, text) =>
  api.post(`/api/video/${cleanVideoId(videoId)}/comments/${commentId}/replies`, { text }).then(res => res.data);

export const deleteComment = (commentId) =>
  api.delete(`/api/comments/${commentId}`).then(res => res.data);

export const getNotes = (videoId, q, tag) => {
  const params = new URLSearchParams();
  if (videoId) params.append('videoId', cleanVideoId(videoId));
  if (q) params.append('q', q);
  if (tag) params.append('tag', tag);
  return api.get(`/api/notes?${params.toString()}`).then(res => res.data);
};

export const createNote = (videoId, content, tags) =>
  api.post('/api/notes', { videoId: cleanVideoId(videoId), content, tags }).then(res => res.data);

export const updateNote = (noteId, content, tags) =>
  api.patch(`/api/notes/${noteId}`, { content, tags }).then(res => res.data);

export const deleteNote = (noteId) =>
  api.delete(`/api/notes/${noteId}`).then(res => res.data);

export const getLogs = () => api.get('/api/logs').then(res => res.data); 