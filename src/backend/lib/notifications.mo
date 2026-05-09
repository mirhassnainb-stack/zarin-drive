import List "mo:core/List";
import Time "mo:core/Time";
import NotificationTypes "../types/notifications";
import CommonTypes "../types/common";

module {
  public func createNotification(
    notifications : List.List<NotificationTypes.Notification>,
    state : { var nextNotificationId : Nat },
    userId : Nat,
    userType : CommonTypes.UserType,
    title : Text,
    message : Text,
    notificationType : CommonTypes.NotificationType,
  ) : NotificationTypes.NotificationPublic {
    let id = state.nextNotificationId;
    state.nextNotificationId += 1;
    let n : NotificationTypes.Notification = {
      id;
      userId;
      userType;
      title;
      message;
      notificationType;
      var isRead = false;
      timestamp = Time.now();
    };
    notifications.add(n);
    toPublic(n);
  };

  public func getNotifications(
    notifications : List.List<NotificationTypes.Notification>,
    userId : Nat,
    userType : CommonTypes.UserType,
  ) : [NotificationTypes.NotificationPublic] {
    notifications.filter(func(n) {
      n.userId == userId and n.userType == userType;
    }).map<NotificationTypes.Notification, NotificationTypes.NotificationPublic>(func(n) { toPublic(n) }).toArray();
  };

  public func markAsRead(
    notifications : List.List<NotificationTypes.Notification>,
    id : CommonTypes.NotificationId,
  ) : Bool {
    switch (notifications.find(func(n) { n.id == id })) {
      case (?n) {
        n.isRead := true;
        true;
      };
      case null false;
    };
  };

  public func toPublic(n : NotificationTypes.Notification) : NotificationTypes.NotificationPublic {
    {
      id = n.id;
      userId = n.userId;
      userType = n.userType;
      title = n.title;
      message = n.message;
      notificationType = n.notificationType;
      isRead = n.isRead;
      timestamp = n.timestamp;
    };
  };
};
