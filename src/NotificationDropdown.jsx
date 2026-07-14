import { useState } from "react";
import { createPortal } from "react-dom";
import { useNotification } from "./NotificationContext";
import "./NotificationDropdown.css";

function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  // isOpen — notification panel khula hai ya band, yeh track karta hai

  const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification } =
    useNotification();
  // Context se saara data/functions liye:
  // notifications      — saari notifications ka array
  // unreadCount        — kitni notifications abhi tak "read" nahi hui
  // markAsRead         — ek notification ko read mark karta hai
  // markAllAsRead      — sabko ek saath read mark karta hai
  // removeNotification — ek notification delete karta hai

  const portalTarget = document.getElementById("notification-portal");
  // portalTarget — index.html mein wo <div id="notification-portal"> jaha
  // panel ko "teleport" karke render karenge, taaki wo Header/navbar ke
  // stacking context mein trap na ho aur hamesha sabse upar dikhe

  return (
    <div className="notif-dropdown-wrap">
      <button className="action-btn icon-only" onClick={() => setIsOpen(!isOpen)}>
        {/* Bell icon */}
        <svg className="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>

        {/* ✅ FIX: Pehle yeh line thi:
              <span className="badge">{unreadCount}</span>
            Isse badge HAMESHA dikhta tha, chahe unreadCount 0 hi kyu na ho
            (jaise screenshot mein "0" dikh raha tha).

            Ab {unreadCount > 0 && ...} condition laga di hai —
            matlab badge sirf TABHI render hoga jab unreadCount
            0 se zyada ho. Agar 0 hai, toh JSX kuch bhi return
            nahi karega aur badge poori tarah gayab rahega. */}
        {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </button>

      {/* ── Notification panel — Portal se document.body mein bahar render hoga ── */}
      {isOpen && portalTarget && createPortal(
        <>
          {/* Dark background overlay — click karne se panel band ho jayega */}
          <div className="notif-overlay" onClick={() => setIsOpen(false)}></div>

          <div className="notif-panel">
            <div className="notif-panel-header">
              <h3>Notifications</h3>

              {/* "Mark all as read" button sirf tab dikhega jab
                  kam se kam 1 unread notification ho */}
              {unreadCount > 0 && (
                <button className="notif-mark-all" onClick={markAllAsRead}>
                  Mark all as read
                </button>
              )}

              <button className="notif-close-btn" onClick={() => setIsOpen(false)}>×</button>
            </div>

            {/* Agar koi notification nahi hai, empty message dikhao
                warna saari notifications list karo */}
            {notifications.length === 0 ? (
              <p className="notif-empty">No notifications yet</p>
            ) : (
              <div className="notif-items-list">
                {notifications.map((n) => (
                  <div
                    className={`notif-item ${!n.read ? "unread" : ""}`}
                    // Agar read nahi hai, toh "unread" class add hogi
                    // (CSS mein halka green background dega)
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                    // Notification pe click karte hi read mark ho jayegi
                  >
                    {/* Unread hone par green dot dikhega */}
                    {!n.read && <span className="notif-dot"></span>}

                    <div className="notif-item-content">
                      <p className="notif-item-title">{n.title}</p>
                      <p className="notif-item-message">{n.message}</p>
                      <span className="notif-item-time">{n.time}</span>
                    </div>

                    {/* Remove/delete button — stopPropagation isliye
                        taaki delete click karne par notification
                        "read" mark na ho jaye (dono ek saath na chalein) */}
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
        // createPortal ka 2nd argument — yahi bata raha hai ki panel
        // ko DOM mein KAHA render karna hai (Header ke andar nahi,
        // seedha document.body ke "notification-portal" div mein)
      )}
    </div>
  );
}

export default NotificationDropdown;