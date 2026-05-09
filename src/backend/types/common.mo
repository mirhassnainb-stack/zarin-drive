import Time "mo:core/Time";

module {
  public type Timestamp = Time.Time;
  public type RideId = Nat;
  public type CustomerId = Nat;
  public type DriverId = Nat;
  public type TransactionId = Nat;
  public type NotificationId = Nat;

  public type Location = {
    latitude : Float;
    longitude : Float;
    address : Text;
  };

  public type VehicleType = {
    #Bike;
    #Rickshaw;
    #Car;
    #PremiumCar;
  };

  public type PaymentMethod = {
    #Cash;
    #Wallet;
    #Easypaisa;
    #JazzCash;
  };

  public type RideStatus = {
    #Searching;
    #Accepted;
    #Arriving;
    #Reached;
    #Started;
    #InProgress;
    #Completed;
    #Cancelled;
  };

  public type DriverRank = {
    #Gold;
    #Diamond;
    #Platinum;
  };

  public type DriverStatus = {
    #Online;
    #Offline;
    #OnRide;
  };

  public type NotificationType = {
    #Ride;
    #Promo;
    #Wallet;
  };

  public type TransactionType = {
    #Credit;
    #Debit;
  };

  public type UserType = {
    #Customer;
    #Driver;
  };
};
