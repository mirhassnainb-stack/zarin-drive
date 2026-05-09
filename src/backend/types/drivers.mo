import CommonTypes "common";

module {
  public type Driver = {
    id : CommonTypes.DriverId;
    var name : Text;
    var phone : Text;
    var vehicleType : CommonTypes.VehicleType;
    var vehicleNumber : Text;
    var cnic : Text;
    activationCode : Text;
    var status : CommonTypes.DriverStatus;
    var walletBalance : Float;
    var dailyEarnings : Float;
    var weeklyEarnings : Float;
    var rating : Float;
    var totalRides : Nat;
    var rank : CommonTypes.DriverRank;
    var profilePicture : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type DriverPublic = {
    id : CommonTypes.DriverId;
    name : Text;
    phone : Text;
    vehicleType : CommonTypes.VehicleType;
    vehicleNumber : Text;
    cnic : Text;
    status : CommonTypes.DriverStatus;
    walletBalance : Float;
    dailyEarnings : Float;
    weeklyEarnings : Float;
    rating : Float;
    totalRides : Nat;
    rank : CommonTypes.DriverRank;
    profilePicture : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type DriverLocationPublic = {
    driverId : CommonTypes.DriverId;
    location : CommonTypes.Location;
    vehicleType : CommonTypes.VehicleType;
    updatedAt : CommonTypes.Timestamp;
  };

  public type DriverLocation = {
    driverId : CommonTypes.DriverId;
    var location : CommonTypes.Location;
    var vehicleType : CommonTypes.VehicleType;
    updatedAt : CommonTypes.Timestamp;
  };

  public type LoginDriverRequest = {
    phone : Text;
    activationCode : Text;
  };

  public type DriverEarnings = {
    driverId : CommonTypes.DriverId;
    daily : Float;
    weekly : Float;
    commission : Float;
    netEarnings : Float;
  };
};
