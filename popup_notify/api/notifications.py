import frappe

@frappe.whitelist()
def get_latest_notifications():
    """
    Example: return last 5 unseen system notifications
    """
    notifications = frappe.get_all(
        "Notification Log",
        filters={"seen": 0},
        fields=["name", "subject", "for_user", "creation"],
        limit=5,
        order_by="creation desc"
    )

    # Mark as seen to prevent repeat
    for n in notifications:
        frappe.db.set_value("Notification Log", n.name, "seen", 1)

    return notifications
