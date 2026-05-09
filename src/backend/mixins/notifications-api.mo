import List "mo:core/List";
import NotificationLib "../lib/notifications";
import NotificationTypes "../types/notifications";
import CommonTypes "../types/common";

mixin (
  notifications : List.List<NotificationTypes.Notification>,
  notificationState : { var nextNotificationId : Nat },
) {
  public query func getNotifications(
    userId : Nat,
    userType : CommonTypes.UserType,
  ) : async [NotificationTypes.NotificationPublic] {
    NotificationLib.getNotifications(notifications, userId, userType);
  };

  public func markNotificationRead(id : CommonTypes.NotificationId) : async Bool {
    NotificationLib.markAsRead(notifications, id);
  };

  public func addNotification(
    userId : Nat,
    userType : CommonTypes.UserType,
    title : Text,
    message : Text,
    notificationType : CommonTypes.NotificationType,
  ) : async NotificationTypes.NotificationPublic {
    NotificationLib.createNotification(notifications, notificationState, userId, userType, title, message, notificationType);
  };
};
