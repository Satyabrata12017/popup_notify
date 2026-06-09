// v15-safe: run after Desk finishes loading
frappe.after_ajax(() => {
    frappe.realtime.on("show_notification_popup", function (data) {
        console.log("Notification received:", data);

        const message = `<strong>${data.subject || ""}</strong><br>${data.email_content || ""}`;

        frappe.show_alert(
            {
                message: message,
                indicator: getIndicatorColor(data.type)
            },
            10
        );

        frappe.utils.play_sound("alert");
    });
});

function getIndicatorColor(type) {
    const colorMap = {
        success: "green",
        error: "red",
        warning: "orange",
        info: "blue",
        Alert: "red",
        Mention: "blue",
        Share: "purple",
        Assignment: "orange",
        "Energy Point": "green"
    };
    return colorMap[type] || "blue";
}
