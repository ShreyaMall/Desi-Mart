import { useState } from "react";
import { createPortal } from "react-dom";
import { useNotification } from "./NotificationContext";
import "./NotificationDropdown.css";

function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification } =
    useNotification();

  const portalTarget = document.getElementById("notification-portal");

  return (
    <div className="notif-dropdown-wrap">
      <button className="action-btn icon-only" onClick={() => setIsOpen(!isOpen)}>
        <svg className="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
        <span className="badge">{unreadCount}</span>
      </button>

      {/* ── Notification panel — ab Portal se document.body mein bahar render hoga ── */}
      {isOpen && portalTarget && createPortal(
        <>
          <div className="notif-overlay" onClick={() => setIsOpen(false)}></div>
          <div className="notif-panel">
            <div className="notif-panel-header">
              <h3>Notifications</h3>
              {unreadCount > 0 && (
                <button className="notif-mark-all" onClick={markAllAsRead}>
                  Mark all as read
                </button>
              )}
              <button className="notif-close-btn" onClick={() => setIsOpen(false)}>×</button>
            </div>

            {notifications.length === 0 ? (
              <p className="notif-empty">No notifications yet</p>
            ) : (
              <div className="notif-items-list">
                {notifications.map((n) => (
                  <div
                    className={`notif-item ${!n.read ? "unread" : ""}`}
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                  >
                    {!n.read && <span className="notif-dot"></span>}
                    <div className="notif-item-content">
                      <p className="notif-item-title">{n.title}</p>
                      <p className="notif-item-message">{n.message}</p>
                      <span className="notif-item-time">{n.time}</span>
                    </div>
                    <button
                      className="notif-item-remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeNotification(n.id);
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>,
        portalTarget
      )}
    </div>
  );
}

export default NotificationDropdown;