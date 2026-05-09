import CommonTypes "common";

module {
  public type Notification = {
    id : CommonTypes.NotificationId;
    userId : Nat;
    userType : CommonTypes.UserType;
    title : Text;
    message : Text;
    notificationType : CommonTypes.NotificationType;
    var isRead : Bool;
    timestamp : CommonTypes.Timestamp;
  };

  public type NotificationPublic = {
    id : CommonTypes.NotificationId;
    userId : Nat;
    userType : CommonTypes.UserType;
    title : Text;
    message : Text;
    notificationType : CommonTypes.NotificationType;
    isRead : Bool;
    timestamp : CommonTypes.Timestamp;
  };
};
