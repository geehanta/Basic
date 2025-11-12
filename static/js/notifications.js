document.addEventListener("DOMContentLoaded", function() {
    const icon = document.getElementById("notificationIcon");
    const badge = document.getElementById("notificationBadge");
    const panel = document.getElementById("notificationPanel");
    const closeBtn = document.getElementById("closePanel");
    const list = document.getElementById("notificationList");

    if (!icon) return;  // ✅ prevents JS errors on pages without nav bar

    function fetchNotifications() {
        fetch("/notifications/")
            .then(res => res.json())
            .then(data => {
                list.innerHTML = "";
                if (data.notifications.length > 0) {
                    badge.textContent = data.count;
                    badge.classList.remove("d-none");
                    data.notifications.forEach(n => {
                        const li = document.createElement("li");
                        li.classList.add("list-group-item", "py-2", "px-2");
                        li.innerHTML = `
                            <div><strong>${n.message}</strong></div>
                            <small class="text-muted">${n.created_at}</small>
                        `;
                        li.addEventListener("click", () => markAsRead(n.id, li));
                        list.appendChild(li);
                    });
                } else {
                    badge.classList.add("d-none");
                    list.innerHTML = "<li class='list-group-item text-center text-muted'>No new notifications</li>";
                }
            })
            .catch(err => console.error("Notification fetch error:", err));
    }

    function markAsRead(id, li) {
        fetch(`/notifications/read/${id}/`)
            .then(() => {
                li.remove();
                if (list.children.length === 0) {
                    badge.classList.add("d-none");
                    list.innerHTML = "<li class='list-group-item text-center text-muted'>No new notifications</li>";
                }
            });
    }

    icon.addEventListener("click", (e) => {
        e.preventDefault();
        const isVisible = panel.style.display === "block";
        document.querySelectorAll("#notificationPanel").forEach(p => p.style.display = "none");
        panel.style.display = isVisible ? "none" : "block";
        if (!isVisible) fetchNotifications();
    });

    closeBtn.addEventListener("click", () => {
        panel.style.display = "none";
    });

    setInterval(fetchNotifications, 60000);
});
