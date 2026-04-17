// Firebase admin removed
import constants from "../constant/constants";
 interface IDetails {
  type: string;
  concernedUser: string;
  concernedUser1?: string;
  date?: string;
  key1?: string;
  key2?: string;
  key3?: string;
}
 interface IFirebase {
  token: string;
  notification: {
    title: string;
    body: string;
  };
  data: {
    type: string;
  };
}

 const predefinedMessage = (details: IDetails): string => {
  const { type, concernedUser, concernedUser1, date, key1, key2 } = details;

  const templates: Record<string, string> = {
    // Profile/account
    [constants.NotificationType.PROFILEUPDATE]: `Dear ${concernedUser}, your profile has been successfully updated.`,
    [constants.NotificationType.PASSWORDCHANGE]: `Dear ${concernedUser}, your password was changed successfully.`,
    [constants.NotificationType.ACCOUNTLOCKED]: `Dear ${concernedUser}, your account has been locked due to multiple failed login attempts.`,
    [constants.NotificationType.ACCOUNTACTIVATED]: `Dear ${concernedUser}, your account has been successfully activated.`,
    [constants.NotificationType.PRENOTIFICATIONSUBSCRIPTION]: `Dear ${concernedUser}, your subscription is nearing expiry. Please renew it to avoid service interruption.`,
    [constants.NotificationType.POSTNOTIFICATIONSUBSCRIPTION]: `Dear ${concernedUser}, your subscription has expired. Please renew to regain access.`,
    // Pharmacy
    [constants.NotificationType.MEDICINEPICKUP]: `Dear ${concernedUser}, please pick up your medication from the pharmacy at ${key1}.`,
    [constants.NotificationType.MEDICINEREQUEST]: `Dear ${concernedUser}, please deliver medication details to the patient ${key1}.`,
    [constants.NotificationType.PRESCRIPTIONEXPIRED]: `Dear ${concernedUser}, your prescription for ${key1} has expired. Please consult your doctor.`,
    [constants.NotificationType.STOCKUNAVAILABLE]: `Dear ${concernedUser}, the medicine ${key1} is currently out of stock.`,
    [constants.NotificationType.MEDICATIONREMINDER]: `Dear ${concernedUser}, it’s time to take your medication: ${key1}.`,
    // Canteen
    [constants.NotificationType.FOODREQUEST]: `Dear ${concernedUser}, your food order has been placed. We’ll notify you when it’s ready.`,
    [constants.NotificationType.ORDERREADY]: `Dear ${concernedUser}, your food order is ready for pickup at ${key1}.`,
    [constants.NotificationType.ORDERCANCELLED]: `Dear ${concernedUser}, your food order has been cancelled.`,
    // Report
    [constants.NotificationType.REPORTAVAILABLE]: `Dear ${concernedUser}, your report for ${key1} is now available.`,
    [constants.NotificationType.REPORTDELAYED]: `Dear ${concernedUser}, your report for ${key1} has been delayed. Expected by ${key2}.`,
    [constants.NotificationType.REPORTERROR]: `Dear ${concernedUser}, there was an issue processing your report. Please contact support.`,
    // Appointments
    [constants.NotificationType.APPOINTMENTBOOKED]: `Dear ${concernedUser}, your appointment with Dr. ${concernedUser1} is confirmed for ${date}.`,
    [constants.NotificationType.APPOINTMENTREMINDER]: `Dear ${concernedUser}, this is a reminder for your appointment with Dr. ${concernedUser1} on ${date}.`,
    [constants.NotificationType.APPOINTMENTCANCELLED]: `Dear ${concernedUser}, your appointment with Dr. ${concernedUser1} on ${date} has been cancelled.`,
    [constants.NotificationType.APPOINTMENTRESCHEDULED]: `Dear ${concernedUser}, your appointment has been rescheduled to ${date} with Dr. ${concernedUser1}.`,
    // Attendance
    [constants.NotificationType.ATTENDANCELATE]: `Dear ${concernedUser}, your attendance is marked late for ${date}.`,
    [constants.NotificationType.ATTENDANCEABSENT]: `Dear ${concernedUser}, your attendance is marked absent for ${date}.`,
    [constants.NotificationType.ATTENDANCEPRESENT]: `Dear ${concernedUser}, your attendance is marked present for ${date}.`,
    [constants.NotificationType.ATTENDANCEPENDING]: `Dear ${concernedUser}, your attendance is still pending for ${date}. Please mark it before the deadline.`,
    // Leave
    [constants.NotificationType.LEAVEREQUESTED]: `Dear ${concernedUser}, your leave request from ${key1} to ${key2} has been submitted for approval.`,
    [constants.NotificationType.LEAVEAPPROVED]: `Dear ${concernedUser}, your leave from ${key1} to ${key2} has been approved. Enjoy your time off!`,
    [constants.NotificationType.LEAVEREJECTED]: `Dear ${concernedUser}, your leave request from ${key1} to ${key2} has been rejected. Please contact HR for more details.`,
    [constants.NotificationType.LEAVEREMINDER]: `Dear ${concernedUser}, you have an upcoming leave scheduled from ${key1} to ${key2}. Please ensure task handover.`,

    [constants.NotificationType.VENDORCREDITLIMIT]: `Dear ${concernedUser}, credit limit for the vendor ${concernedUser1} is assigned for ${key1} days and credit limit is ${key2}.`,
    [constants.NotificationType.VENDORCREDITLIMIT5DAYSBEFORE]: `Dear ${concernedUser}, credit limit days will be expiring on ${date} for vendor ${concernedUser1} for bill-no ${key1} of balance ${key2}.`,
    [constants.NotificationType.VENDORCREDITLIMITEXPIRATION]: `Dear ${concernedUser}, credit limit for vendor ${concernedUser1} has been expired on ${date} for transaction id ${key1} of balance ${key2}.`,
    [constants.NotificationType.VENDORCREDITLIMITEXCEED]: `Dear ${concernedUser}, credit limit exceeded for vendor ${concernedUser1}.`,
  };

  return templates[type] || `Notification type "${type}" not recognized.`;
};

 const predefinedTitle = (details: IDetails): string => {
  const { type } = details;
  const templates: Record<string, string> = {
    // Profile/Account Notifications
    [constants.NotificationType.PROFILEUPDATE]: "Profile Updated Successfully",
    [constants.NotificationType.PASSWORDCHANGE]: "Password Changed Successfully",
    [constants.NotificationType.ACCOUNTLOCKED]: "Account Locked - Security Alert",
    [constants.NotificationType.ACCOUNTACTIVATED]: "Account Activated Successfully",
    [constants.NotificationType.PRENOTIFICATIONSUBSCRIPTION]: "Subscription Renewal Reminder",
    [constants.NotificationType.POSTNOTIFICATIONSUBSCRIPTION]: "Subscription Expired",

    // Pharmacy Notifications
    [constants.NotificationType.MEDICINEPICKUP]: "Your Medication is Ready for Pickup",
    [constants.NotificationType.MEDICINEREQUEST]: "New Medicine Request Received",
    [constants.NotificationType.PRESCRIPTIONEXPIRED]: "Prescription Expired - Renewal Needed",
    [constants.NotificationType.STOCKUNAVAILABLE]: "Medication Currently Unavailable",
    [constants.NotificationType.MEDICATIONREMINDER]: "Time to Take Your Medication",

    // Canteen Notifications
    [constants.NotificationType.FOODREQUEST]: "New Food Order Received",
    [constants.NotificationType.ORDERREADY]: "Your Order is Ready",
    [constants.NotificationType.ORDERCANCELLED]: "Order Cancellation Confirmation",

    // Report Notifications
    [constants.NotificationType.REPORTAVAILABLE]: "Your Report is Now Available",
    [constants.NotificationType.REPORTDELAYED]: "Report Processing Delayed",
    [constants.NotificationType.REPORTERROR]: "Report Generation Error",

    // Appointment Notifications
    [constants.NotificationType.APPOINTMENTBOOKED]: "Appointment Confirmed",
    [constants.NotificationType.APPOINTMENTREMINDER]: "Upcoming Appointment Reminder",
    [constants.NotificationType.APPOINTMENTCANCELLED]: "Appointment Cancellation Notice",
    [constants.NotificationType.APPOINTMENTRESCHEDULED]: "Appointment Rescheduled",

    // Attendance Notifications
    [constants.NotificationType.ATTENDANCELATE]: "Late Attendance Recorded",
    [constants.NotificationType.ATTENDANCEABSENT]: "Absence Marked in Attendance",
    [constants.NotificationType.ATTENDANCEPRESENT]: "Attendance Marked Present",
    [constants.NotificationType.ATTENDANCEPENDING]: "Attendance Approval Pending",

    // Leave Notifications
    [constants.NotificationType.LEAVEREQUESTED]: "New Leave Request Submitted",
    [constants.NotificationType.LEAVEAPPROVED]: "Leave Request Approved",
    [constants.NotificationType.LEAVEREJECTED]: "Leave Request Denied",
    [constants.NotificationType.LEAVEREMINDER]: "Upcoming Leave Reminder",

    // Leave Notifications
    [constants.NotificationType.VENDORCREDITLIMIT]: "Vender Limit for setup",
    [constants.NotificationType.VENDORCREDITLIMIT5DAYSBEFORE]: "Expiration of Vendor Credit Limit in 5 days",
    [constants.NotificationType.VENDORCREDITLIMITEXPIRATION]: "Vendor Credit Limit Expiration",
    [constants.NotificationType.VENDORCREDITLIMITEXCEED]: "Vendor Credit Limit Exceed",
  };

  return templates[type] || `System Notification: ${type}`;
};

const firebaseMessage = async (message: IFirebase): Promise<string | null> => {
  console.log("Firebase message disabled.");
  return null;
};

export {
  IDetails,
  IFirebase,
  firebaseMessage,
  predefinedTitle,
  predefinedMessage

}
