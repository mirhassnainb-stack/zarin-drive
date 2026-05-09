import List "mo:core/List";
import DriverLib "../lib/drivers";
import DriverTypes "../types/drivers";
import CommonTypes "../types/common";

mixin (
  drivers : List.List<DriverTypes.Driver>,
  driverLocations : List.List<DriverTypes.DriverLocation>,
) {
  public func loginDriver(req : DriverTypes.LoginDriverRequest) : async ?DriverTypes.DriverPublic {
    DriverLib.loginDriver(drivers, req);
  };

  public query func getDriver(id : CommonTypes.DriverId) : async ?DriverTypes.DriverPublic {
    DriverLib.getDriver(drivers, id);
  };

  public func updateDriverStatus(id : CommonTypes.DriverId, status : CommonTypes.DriverStatus) : async Bool {
    DriverLib.updateDriverStatus(drivers, id, status);
  };

  public func updateDriverLocation(driverId : CommonTypes.DriverId, location : CommonTypes.Location) : async () {
    DriverLib.updateDriverLocation(driverLocations, drivers, driverId, location);
  };

  public query func getOnlineDriversByType(vehicleType : CommonTypes.VehicleType) : async [DriverTypes.DriverPublic] {
    DriverLib.getOnlineDriversByType(drivers, vehicleType);
  };

  public query func getDriverEarnings(id : CommonTypes.DriverId) : async ?DriverTypes.DriverEarnings {
    DriverLib.getDriverEarnings(drivers, id);
  };

  public query func getAllOnlineDriverLocations() : async [DriverTypes.DriverLocationPublic] {
    DriverLib.getAllOnlineDriverLocations(drivers, driverLocations);
  };
};
