import React, { useState, useEffect } from 'react';
import { MessageSquare, Reply, Trash2, Plus, Send, User } from 'lucide-react';
import { getComments, addComment, replyToComment, deleteComment } from '../services/api';
import toast from 'react-hot-toast';

const Comments = ({ videoId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [replyTexts, setReplyTexts] = useState({});
  const [showReplyForms, setShowReplyForms] = useState({});

  useEffect(() => {
    if (videoId) {
      fetchComments();
    }
  }, [videoId]);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const commentsData = await getComments(videoId);
      setComments(commentsData.items || []);
      toast.success('Comments loaded successfully');
    } catch (error) {
      toast.error('Failed to load comments');
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await addComment(videoId, newComment);
      setNewComment('');
      toast.success('Comment added successfully');
      fetchComments(); // Refresh comments
    } catch (error) {
      toast.error('Failed to add comment');
      console.error('Error adding comment:', error);
    }
  };

  const handleReply = async (commentId) => {
    const replyText = replyTexts[commentId];
    if (!replyText?.trim()) return;

    try {
      await replyToComment(videoId, commentId, replyText);
      setReplyTexts({ ...replyTexts, [commentId]: '' });
      setShowReplyForms({ ...showReplyForms, [commentId]: false });
      toast.success('Reply added successfully');
      fetchComments(); // Refresh comments
    } catch (error) {
      toast.error('Failed to add reply');
      console.error('Error adding reply:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await deleteComment(commentId);
      toast.success('Comment deleted successfully');
      fetchComments(); // Refresh comments
    } catch (error) {
      toast.error('Failed to delete comment');
      console.error('Error deleting comment:', error);
    }
  };

  const toggleReplyForm = (commentId) => {
    setShowReplyForms({
      ...showReplyForms,
      [commentId]: !showReplyForms[commentId]
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex space-x-3">
                <div className="bg-gray-300 h-10 w-10 rounded-full"></div>
                <div className="flex-1">
                  <div className="bg-gray-300 h-4 rounded w-1/4 mb-2"></div>
                  <div className="bg-gray-300 h-16 rounded"></div>
                </div>
              </div>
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
          <MessageSquare className="h-5 w-5" />
          <span>Comments ({comments.length})</span>
        </h2>
        <button
          onClick={fetchComments}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          Refresh
        </button>
      </div>

      {/* Add new comment form */}
      <form onSubmit={handleAddComment} className="mb-8">
        <div className="border rounded-lg p-4 bg-gray-50">
          <div className="flex items-start space-x-3">
            <User className="h-8 w-8 text-gray-400 mt-1" />
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a public comment..."
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition duration-200"
                >
                  <Send className="h-4 w-4" />
                  <span>Comment</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Comments list */}
      <div className="space-y-6">
        {comments.map((commentThread) => {
          const comment = commentThread.snippet?.topLevelComment;
          const commentId = comment?.id;
          
          if (!comment) return null;
          
          return (
            <div key={commentThread.id} className="border-b pb-6">
              {/* Main comment */}
              <div className="flex space-x-3">
                <img
                  src={`https://yt3.ggpht.com/a/default-user=s28-c-k-c0x00ffffff-no-rj`}
                  alt={comment.snippet?.authorDisplayName || 'User'}
                  className="h-10 w-10 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900">
                      {comment.snippet?.authorDisplayName || 'Unknown User'}
                    </span>
                    <span className="text-sm text-gray-500">
                      {comment.snippet?.publishedAt ? formatDate(comment.snippet.publishedAt) : 'Unknown date'}
                    </span>
                  </div>
                  
                  <p className="text-gray-800 mb-2 whitespace-pre-wrap">
                    {comment.snippet?.textDisplay?.replace(/<[^>]+>/g, '') || 'No content'}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-500">
                      {comment.snippet?.likeCount || 0} likes
                    </span>
                    
                    <button
                      onClick={() => toggleReplyForm(commentId)}
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
                    >
                      <Reply className="h-4 w-4" />
                      <span>Reply</span>
                    </button>
                    
                    <button
                      onClick={() => handleDeleteComment(commentId)}
                      className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  </div>

                  {/* Reply form */}
                  {showReplyForms[commentId] && (
                    <div className="mt-4 ml-4 border-l-2 border-gray-200 pl-4">
                      <div className="flex space-x-3">
                        <User className="h-6 w-6 text-gray-400 mt-1" />
                        <div className="flex-1">
                          <textarea
                            value={replyTexts[commentId] || ''}
                            onChange={(e) => setReplyTexts({
                              ...replyTexts,
                              [commentId]: e.target.value
                            })}
                            placeholder="Add a reply..."
                            rows={2}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                          />
                          <div className="flex justify-end space-x-2 mt-2">
                            <button
                              onClick={() => toggleReplyForm(commentId)}
                              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleReply(commentId)}
                              disabled={!replyTexts[commentId]?.trim()}
                              className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Existing replies */}
                  {commentThread.replies && (
                    <div className="mt-4 ml-4 space-y-3 border-l-2 border-gray-200 pl-4">
                      {commentThread.replies.comments.map((reply) => (
                        <div key={reply.id} className="flex space-x-3">
                          <img
                            src={`https://yt3.ggpht.com/a/default-user=s28-c-k-c0x00ffffff-no-rj`}
                            alt={reply.snippet?.authorDisplayName || 'User'}
                            className="h-8 w-8 rounded-full"
                          />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-gray-900 text-sm">
                                {reply.snippet?.authorDisplayName || 'Unknown User'}
                              </span>
                              <span className="text-xs text-gray-500">
                                {reply.snippet?.publishedAt ? formatDate(reply.snippet.publishedAt) : 'Unknown date'}
                              </span>
                            </div>
                            <p className="text-gray-800 text-sm whitespace-pre-wrap">
                              {reply.snippet?.textDisplay?.replace(/<[^>]+>/g, '') || 'No content'}
                            </p>
                            <div className="flex items-center space-x-4 text-xs mt-1">
                              <span className="text-gray-500">
                                {reply.snippet?.likeCount || 0} likes
                              </span>
                              <button
                                onClick={() => handleDeleteComment(reply.id)}
                                className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {comments.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-500">
          <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No comments found</p>
        </div>
      )}
    </div>
  );
};

export default Comments; 