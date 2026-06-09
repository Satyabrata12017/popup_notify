import frappe


@frappe.whitelist()
def show_notification_popup(doc, method=None):
    """
    Trigger real-time popup notification when Notification Log is created
    """
    # Get the user for whom the notification is created
    target_user = doc.for_user or frappe.session.user
    
    # Publish real-time event to show popup
    frappe.publish_realtime(
        event="show_notification_popup",
        message={
            "subject": doc.subject,
            "email_content": doc.email_content or doc.subject,
            "document_type": doc.document_type,
            "document_name": doc.document_name,
            "from_user": doc.from_user,
            "type": doc.type or "info",
            "notification_log_name": doc.name
        },
        user=target_user,
        after_commit=True
    )