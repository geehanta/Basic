document.addEventListener("DOMContentLoaded", function() {
    const icon = document.getElementById("notificationIcon");
    const badge = document.getElementById("notificationBadge");
    const panel = document.getElementById("notificationPanel");
    const closeBtn = document.getElementById("closePanel");
    const list = document.getElementById("notificationList");

    if (!icon || !panel) return;

    function fetchNotifications(showPanel = false) {
        fetch("/notifications/")
            .then(res => res.json())
            .then(data => {
                list.innerHTML = "";
                if (data.notifications.length > 0) {
                    badge.textContent = data.count;
                    badge.classList.remove("d-none");

                    data.notifications.forEach(n => {
                        const li = document.createElement("li");
                        li.classList.add("notification-item", "unread");
                        li.innerHTML = `
                            <div class="notif-content">
                                <span class="notif-message">${n.message}</span>
                                <small>${n.created_at}</small>
                            </div>
                            <span class="notif-dot"></span>
                        `;
                        li.addEventListener("click", () => markAsRead(n.id, li));
                        list.appendChild(li);
                    });
                } else {
                    badge.classList.add("d-none");
                    list.innerHTML = "<li class='text-center py-3 text-muted'>No new notifications</li>";
                }

                if (showPanel) panel.style.display = "block";
            })
            .catch(err => console.error("Notification fetch error:", err));
    }

    function markAsRead(id, li) {
        li.classList.remove("unread");
        li.classList.add("fade-out");
        fetch(`/notifications/read/${id}/`)
            .then(() => {
                setTimeout(() => {
                    li.remove();
                    if (list.children.length === 0) {
                        badge.classList.add("d-none");
                        list.innerHTML = "<li class='text-center py-3 text-muted'>No new notifications</li>";
                    }
                }, 250);
            });
    }

    icon.addEventListener("click", (e) => {
        e.preventDefault();
        const visible = panel.style.display === "block";
        panel.style.display = visible ? "none" : "block";
        if (!visible) fetchNotifications(true);
    });

    closeBtn.addEventListener("click", () => {
        panel.style.display = "none";
    });

    // Fetch immediately + refresh every 60s
    fetchNotifications(false);
    setInterval(fetchNotifications, 60000);
});

// Close when clicking outside the panel or bell icon
document.addEventListener("click", function (event) {
    const isClickInsidePanel = panel.contains(event.target);
    const isClickOnBell = icon.contains(event.target);

    // If clicked outside both bell and panel -> close
    if (!isClickInsidePanel && !isClickOnBell) {
        panel.style.display = "none";
    }
});

setInterval(() => {
    fetch("/notifications/get/")
    .then(res => res.json())
    .then(data => {
        updateNotificationBell(data.count);
        updateDropdown(data.notifications);
    });
}, 10000);