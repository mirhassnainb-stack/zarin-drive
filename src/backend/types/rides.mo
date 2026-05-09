import CommonTypes "common";

module {
  public type Ride = {
    id : CommonTypes.RideId;
    customerId : CommonTypes.CustomerId;
    var driverId : ?CommonTypes.DriverId;
    pickupLocation : CommonTypes.Location;
    dropLocation : CommonTypes.Location;
    vehicleType : CommonTypes.VehicleType;
    var status : CommonTypes.RideStatus;
    var fare : Float;
    var distance : Float;
    var paymentMethod : CommonTypes.PaymentMethod;
    otp : Text;
    var rating : ?Nat;
    var feedback : ?Text;
    createdAt : CommonTypes.Timestamp;
    var completedAt : ?CommonTypes.Timestamp;
  };

  public type RidePublic = {
    id : CommonTypes.RideId;
    customerId : CommonTypes.CustomerId;
    driverId : ?CommonTypes.DriverId;
    pickupLocation : CommonTypes.Location;
    dropLocation : CommonTypes.Location;
    vehicleType : CommonTypes.VehicleType;
    status : CommonTypes.RideStatus;
    fare : Float;
    distance : Float;
    paymentMethod : CommonTypes.PaymentMethod;
    otp : Text;
    rating : ?Nat;
    feedback : ?Text;
    createdAt : CommonTypes.Timestamp;
    completedAt : ?CommonTypes.Timestamp;
  };

  public type BookRideRequest = {
    customerId : CommonTypes.CustomerId;
    pickupLocation : CommonTypes.Location;
    dropLocation : CommonTypes.Location;
    vehicleType : CommonTypes.VehicleType;
    paymentMethod : CommonTypes.PaymentMethod;
  };

  public type FareEstimate = {
    vehicleType : CommonTypes.VehicleType;
    estimatedFare : Float;
    estimatedDistance : Float;
    estimatedEta : Nat;
    nearbyDrivers : Nat;
  };
};
