import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bell, CheckCheck, CheckCircle2, XCircle, DollarSign, Heart,
  MessageSquare, UserPlus, Music, Flag, RotateCcw, ShoppingBag
} from 'lucide-react';
import Panel from '../components/Panel';
import Button from '../components/Button';
import { useNotifications } from '../context/NotificationContext';
import { NotificationType } from '../types';

const ICONS: Record<NotificationType, { icon: React.ElementType; color: string }> = {
  approved: { icon: CheckCircle2, color: 'text-green-500 bg-green-500/10' },
  rejected: { icon: XCircle, color: 'text-red-500 bg-red-500/10' },
  sale: { icon: DollarSign, color: 'text-green-500 bg-green-500/10' },
  purchase: { icon: ShoppingBag, color: 'text-brand-500 bg-brand-500/10' },
  like: { icon: Heart, color: 'text-brand-500 bg-brand-500/10' },
  comment: { icon: MessageSquare, color: 'text-blue-400 bg-blue-400/10' },
  follow: { icon: UserPlus, color: 'text-blue-400 bg-blue-400/10' },
  new_beat: { icon: Music, color: 'text-brand-500 bg-brand-500/10' },
  report_resolved: { icon: Flag, color: 'text-amber-500 bg-amber-500/10' },
  refund: { icon: RotateCcw, color: 'text-amber-500 bg-amber-500/10' }
};

const Notifications: React.FC = () => {
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-4xl font-heading font-bold text-white mb-2">Notifications</h1>
            <p className="text-zinc-500 font-medium">
              {unreadCount > 0 ? `${unreadCount} unread` : 'You’re all caught up.'}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="secondary" size="sm" className="gap-2" onClick={markAllRead}>
              <CheckCheck size={16} /> Mark all read
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
            <Bell className="mx-auto text-zinc-700 mb-4" size={48} />
            <p className="text-zinc-500 font-medium">No notifications yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map(n => {
              const { icon: Icon, color } = ICONS[n.type];
              const content = (
                <Panel
                  className={`p-5 flex items-start gap-4 transition-colors hover:border-zinc-700 ${!n.read ? 'bg-zinc-900 border-zinc-700' : 'bg-zinc-900/40'}`}
                >
                  <div className={`p-2.5 rounded-lg flex-shrink-0 ${color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-bold text-sm ${!n.read ? 'text-white' : 'text-zinc-400'}`}>{n.title}</h4>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />}
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed">{n.text}</p>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-bold flex-shrink-0 mt-1">{n.date}</span>
                </Panel>
              );

              return n.link ? (
                <Link key={n.id} to={n.link} className="block" onClick={() => markRead(n.id)}>
                  {content}
                </Link>
              ) : (
                <div key={n.id} className="cursor-pointer" onClick={() => markRead(n.id)}>
                  {content}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
