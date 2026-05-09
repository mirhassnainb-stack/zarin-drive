import List "mo:core/List";
import RideLib "../lib/rides";
import RideTypes "../types/rides";
import CommonTypes "../types/common";

mixin (
  rides : List.List<RideTypes.Ride>,
  rideState : { var nextRideId : Nat },
) {
  public func bookRide(req : RideTypes.BookRideRequest) : async RideTypes.RidePublic {
    RideLib.bookRide(rides, rideState, req);
  };

  public query func getRide(id : CommonTypes.RideId) : async ?RideTypes.RidePublic {
    RideLib.getRide(rides, id);
  };

  public query func getActiveRides() : async [RideTypes.RidePublic] {
    RideLib.getActiveRides(rides);
  };

  public query func getCustomerRides(customerId : CommonTypes.CustomerId) : async [RideTypes.RidePublic] {
    RideLib.getCustomerRides(rides, customerId);
  };

  public query func getDriverRides(driverId : CommonTypes.DriverId) : async [RideTypes.RidePublic] {
    RideLib.getDriverRides(rides, driverId);
  };

  public func updateRideStatus(
    id : CommonTypes.RideId,
    status : CommonTypes.RideStatus,
    driverId : ?CommonTypes.DriverId,
  ) : async Bool {
    RideLib.updateRideStatus(rides, id, status, driverId);
  };

  public func completeRide(id : CommonTypes.RideId, fare : Float) : async ?RideTypes.RidePublic {
    RideLib.completeRide(rides, id, fare);
  };

  public func rateRide(id : CommonTypes.RideId, rating : Nat, feedback : ?Text) : async Bool {
    RideLib.rateRide(rides, id, rating, feedback);
  };

  public query func estimateFare(
    pickup : CommonTypes.Location,
    drop : CommonTypes.Location,
    vehicleType : CommonTypes.VehicleType,
    nearbyDrivers : Nat,
  ) : async RideTypes.FareEstimate {
    RideLib.estimateFare(pickup, drop, vehicleType, nearbyDrivers);
  };
};
