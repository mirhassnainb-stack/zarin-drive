import List "mo:core/List";
import Time "mo:core/Time";
import DriverTypes "../types/drivers";
import CommonTypes "../types/common";

module {
  // Rank thresholds based on total rides
  let _GOLD_RIDES : Nat = 0;
  let DIAMOND_RIDES : Nat = 50;
  let PLATINUM_RIDES : Nat = 150;

  // Wallet limits per rank
  let GOLD_LIMIT : Float = 3000.0;
  let DIAMOND_LIMIT : Float = 5000.0;
  let PLATINUM_LIMIT : Float = 8000.0;

  func rankWalletLimit(rank : CommonTypes.DriverRank) : Float {
    switch (rank) {
      case (#Gold) GOLD_LIMIT;
      case (#Diamond) DIAMOND_LIMIT;
      case (#Platinum) PLATINUM_LIMIT;
    };
  };

  func computeRank(totalRides : Nat) : CommonTypes.DriverRank {
    if (totalRides >= PLATINUM_RIDES) #Platinum
    else if (totalRides >= DIAMOND_RIDES) #Diamond
    else #Gold;
  };

  public func loginDriver(
    drivers : List.List<DriverTypes.Driver>,
    req : DriverTypes.LoginDriverRequest,
  ) : ?DriverTypes.DriverPublic {
    switch (drivers.find(func(d) { d.phone == req.phone and d.activationCode == req.activationCode })) {
      case (?d) ?(toPublic(d));
      case null null;
    };
  };

  public func getDriver(
    drivers : List.List<DriverTypes.Driver>,
    id : CommonTypes.DriverId,
  ) : ?DriverTypes.DriverPublic {
    switch (drivers.find(func(d) { d.id == id })) {
      case (?d) ?(toPublic(d));
      case null null;
    };
  };

  public func updateDriverStatus(
    drivers : List.List<DriverTypes.Driver>,
    id : CommonTypes.DriverId,
    status : CommonTypes.DriverStatus,
  ) : Bool {
    switch (drivers.find(func(d) { d.id == id })) {
      case (?d) {
        d.status := status;
        true;
      };
      case null false;
    };
  };

  public func getOnlineDriversByType(
    drivers : List.List<DriverTypes.Driver>,
    vehicleType : CommonTypes.VehicleType,
  ) : [DriverTypes.DriverPublic] {
    drivers.filter(func(d) {
      d.vehicleType == vehicleType and (d.status == #Online);
    }).map<DriverTypes.Driver, DriverTypes.DriverPublic>(func(d) { toPublic(d) }).toArray();
  };

  public func getDriverEarnings(
    drivers : List.List<DriverTypes.Driver>,
    id : CommonTypes.DriverId,
  ) : ?DriverTypes.DriverEarnings {
    switch (drivers.find(func(d) { d.id == id })) {
      case (?d) {
        let commission = d.dailyEarnings * 0.2;
        ?{
          driverId = d.id;
          daily = d.dailyEarnings;
          weekly = d.weeklyEarnings;
          commission;
          netEarnings = d.dailyEarnings - commission;
        };
      };
      case null null;
    };
  };

  public func creditDriverEarnings(
    drivers : List.List<DriverTypes.Driver>,
    id : CommonTypes.DriverId,
    amount : Float,
  ) : Bool {
    switch (drivers.find(func(d) { d.id == id })) {
      case (?d) {
        let netAmount = amount * 0.8; // 20% commission deducted
        d.walletBalance += netAmount;
        d.dailyEarnings += netAmount;
        d.weeklyEarnings += netAmount;
        d.totalRides += 1;
        // Update rank based on total rides
        d.rank := computeRank(d.totalRides);
        // Check wallet limit and pause if exceeded
        let limit = rankWalletLimit(d.rank);
        if (d.walletBalance > limit) {
          d.status := #Offline;
        };
        true;
      };
      case null false;
    };
  };

  public func updateDriverRank(
    drivers : List.List<DriverTypes.Driver>,
    id : CommonTypes.DriverId,
  ) : () {
    switch (drivers.find(func(d) { d.id == id })) {
      case (?d) {
        d.rank := computeRank(d.totalRides);
      };
      case null {};
    };
  };

  public func getAllOnlineDriverLocations(
    drivers : List.List<DriverTypes.Driver>,
    driverLocations : List.List<DriverTypes.DriverLocation>,
  ) : [DriverTypes.DriverLocationPublic] {
    // Collect IDs of online/on-ride drivers
    let onlineIds = drivers.filter(func(d) {
      d.status == #Online or d.status == #OnRide;
    }).map<DriverTypes.Driver, CommonTypes.DriverId>(func(d) { d.id });

    let result = List.empty<DriverTypes.DriverLocationPublic>();
    onlineIds.forEach(func(dId) {
      switch (driverLocations.find(func(loc) { loc.driverId == dId })) {
        case (?loc) {
          switch (drivers.find(func(d) { d.id == dId })) {
            case (?d) {
              result.add({
                driverId = loc.driverId;
                location = loc.location;
                vehicleType = d.vehicleType;
                updatedAt = loc.updatedAt;
              });
            };
            case null {};
          };
        };
        case null {};
      };
    });
    result.toArray();
  };

  public func updateDriverLocation(
    driverLocations : List.List<DriverTypes.DriverLocation>,
    drivers : List.List<DriverTypes.Driver>,
    driverId : CommonTypes.DriverId,
    location : CommonTypes.Location,
  ) : () {
    switch (driverLocations.find(func(loc) { loc.driverId == driverId })) {
      case (?loc) {
        loc.location := location;
      };
      case null {
        let vType : CommonTypes.VehicleType = switch (drivers.find(func(d) { d.id == driverId })) {
          case (?d) d.vehicleType;
          case null #Car;
        };
        driverLocations.add({
          driverId;
          var location;
          var vehicleType = vType;
          updatedAt = Time.now();
        });
      };
    };
  };

  public func toPublic(driver : DriverTypes.Driver) : DriverTypes.DriverPublic {
    {
      id = driver.id;
      name = driver.name;
      phone = driver.phone;
      vehicleType = driver.vehicleType;
      vehicleNumber = driver.vehicleNumber;
      cnic = driver.cnic;
      status = driver.status;
      walletBalance = driver.walletBalance;
      dailyEarnings = driver.dailyEarnings;
      weeklyEarnings = driver.weeklyEarnings;
      rating = driver.rating;
      totalRides = driver.totalRides;
      rank = driver.rank;
      profilePicture = driver.profilePicture;
      createdAt = driver.createdAt;
    };
  };
};
