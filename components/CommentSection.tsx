import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Trash2, Flag, Send } from 'lucide-react';
import Panel from './Panel';
import Button from './Button';
import ReportModal from './ReportModal';
import { useAuth } from '../context/AuthContext';
import { Comment } from '../types';
import { MOCK_COMMENTS } from '../constants';

interface CommentSectionProps {
  beatId: string;
}

// Flat (non-threaded) comments, newest first (spec §9). Signed-in users can
// post, delete their own comments, and report others'.
const CommentSection: React.FC<CommentSectionProps> = ({ beatId }) => {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState<Comment[]>(
    MOCK_COMMENTS.filter(c => c.beatId === beatId)
  );
  const [draft, setDraft] = useState('');
  const [reporting, setReporting] = useState<Comment | null>(null);

  const postComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !user) return;
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      beatId,
      author: user.name,
      text: draft.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setComments([newComment, ...comments]);
    setDraft('');
  };

  const deleteComment = (id: string) => {
    setComments(comments.filter(c => c.id !== id));
  };

  return (
    <div>
      <h2 className="text-3xl font-heading font-bold text-white mb-8 flex items-center gap-3">
        <MessageSquare size={26} className="text-brand-500" />
        Comments <span className="text-zinc-600 text-2xl">({comments.length})</span>
      </h2>

      {/* Composer */}
      {isAuthenticated ? (
        <form onSubmit={postComment} className="flex gap-3 mb-8">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Share your thoughts on this beat..."
            className="flex-1 bg-zinc-950/50 border border-zinc-800 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-zinc-600 transition-colors font-medium text-sm placeholder-zinc-600"
          />
          <Button type="submit" disabled={!draft.trim()} className="gap-2">
            <Send size={16} /> Post
          </Button>
        </form>
      ) : (
        <div className="mb-8 p-4 bg-zinc-900/50 border border-dashed border-zinc-800 rounded-lg text-sm text-zinc-500 font-medium">
          <Link to="/login" className="text-brand-500 hover:text-brand-400 font-bold">Sign in</Link> to join the conversation.
        </div>
      )}

      {/* Comment list — newest first */}
      {comments.length === 0 ? (
        <div className="text-center py-12 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
          <p className="text-zinc-600 font-medium">No comments yet. Be the first!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map(comment => {
            const isOwn = user?.name === comment.author;
            return (
              <Panel key={comment.id} className="p-5 group">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <img
                      src={`https://picsum.photos/seed/${comment.author}/80/80`}
                      alt={comment.author}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-zinc-800"
                    />
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="text-white font-bold text-sm">{comment.author}</span>
                        <span className="text-zinc-600 text-xs font-medium">{comment.date}</span>
                      </div>
                      <p className="text-zinc-300 text-sm leading-relaxed">{comment.text}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isOwn ? (
                      <button
                        onClick={() => deleteComment(comment.id)}
                        className="p-2 text-zinc-600 hover:text-red-500 transition-colors"
                        title="Delete your comment"
                      >
                        <Trash2 size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setReporting(comment)}
                        className="p-2 text-zinc-600 hover:text-brand-500 transition-colors"
                        title="Report comment"
                      >
                        <Flag size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      {reporting && (
        <ReportModal
          targetLabel={`comment by ${reporting.author}`}
          onClose={() => setReporting(null)}
        />
      )}
    </div>
  );
};

export default CommentSection;
