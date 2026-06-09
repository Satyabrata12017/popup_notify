frappe.ready(function() {
    // Function to display popup
    function showPopup(notifications) {
        notifications.forEach(n => {
            frappe.show_alert({
                message: __("🔔 " + n.subject),
                indicator: 'blue'
            }, 5);
        });
    }

    // Fetch from backend
    function fetchNotifications() {
        frappe.call({
            method: "popup_notify.api.notifications.get_latest_notifications",
            callback: function(r) {
                if (r.message && r.message.length > 0) {
                    showPopup(r.message);
                }
            }
        });
    }

    // Run every 5 seconds
    setInterval(fetchNotifications, 5000);
});
