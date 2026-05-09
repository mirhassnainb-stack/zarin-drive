import List "mo:core/List";
import Time "mo:core/Time";
import RideTypes "../types/rides";
import CommonTypes "../types/common";

module {
  // Fare config: (base, perKm)
  func fareConfig(vt : CommonTypes.VehicleType) : (Float, Float) {
    switch (vt) {
      case (#Bike) (80.0, 20.0);
      case (#Rickshaw) (120.0, 30.0);
      case (#Car) (150.0, 40.0);
      case (#PremiumCar) (250.0, 60.0);
    };
  };

  func calcDistance(p1 : CommonTypes.Location, p2 : CommonTypes.Location) : Float {
    // Equirectangular approximation in km (sufficient for Gwadar distances)
    let dlat = p2.latitude - p1.latitude;
    let dlon = p2.longitude - p1.longitude;
    let avgLat = (p1.latitude + p2.latitude) / 2.0;
    let cosLat = 1.0 - (avgLat * 3.14159265 / 180.0) * (avgLat * 3.14159265 / 180.0) / 2.0;
    let x = dlon * cosLat * 111.319;
    let y = dlat * 110.574;
    let dist2 = x * x + y * y;
    if (dist2 <= 0.0) { 0.1 } else {
      var guess = dist2 / 2.0;
      var i = 0;
      while (i < 8) {
        guess := (guess + dist2 / guess) / 2.0;
        i += 1;
      };
      guess;
    };
  };

  public func bookRide(
    rides : List.List<RideTypes.Ride>,
    state : { var nextRideId : Nat },
    req : RideTypes.BookRideRequest,
  ) : RideTypes.RidePublic {
    let id = state.nextRideId;
    state.nextRideId += 1;
    let dist = calcDistance(req.pickupLocation, req.dropLocation);
    let (base, perKm) = fareConfig(req.vehicleType);
    let fare = base + perKm * dist;
    let otp = generateOtp();
    let ride : RideTypes.Ride = {
      id;
      customerId = req.customerId;
      var driverId = null;
      pickupLocation = req.pickupLocation;
      dropLocation = req.dropLocation;
      vehicleType = req.vehicleType;
      var status = #Searching;
      var fare;
      var distance = dist;
      var paymentMethod = req.paymentMethod;
      otp;
      var rating = null;
      var feedback = null;
      createdAt = Time.now();
      var completedAt = null;
    };
    rides.add(ride);
    toPublic(ride);
  };

  public func getRide(
    rides : List.List<RideTypes.Ride>,
    id : CommonTypes.RideId,
  ) : ?RideTypes.RidePublic {
    switch (rides.find(func(r) { r.id == id })) {
      case (?r) ?(toPublic(r));
      case null null;
    };
  };

  public func getActiveRides(
    rides : List.List<RideTypes.Ride>,
  ) : [RideTypes.RidePublic] {
    rides.filter(func(r) {
      switch (r.status) {
        case (#Completed) false;
        case (#Cancelled) false;
        case (_) true;
      };
    }).map<RideTypes.Ride, RideTypes.RidePublic>(func(r) { toPublic(r) }).toArray();
  };

  public func getCustomerRides(
    rides : List.List<RideTypes.Ride>,
    customerId : CommonTypes.CustomerId,
  ) : [RideTypes.RidePublic] {
    rides.filter(func(r) { r.customerId == customerId })
      .map<RideTypes.Ride, RideTypes.RidePublic>(func(r) { toPublic(r) })
      .toArray();
  };

  public func getDriverRides(
    rides : List.List<RideTypes.Ride>,
    driverId : CommonTypes.DriverId,
  ) : [RideTypes.RidePublic] {
    rides.filter(func(r) {
      switch (r.driverId) {
        case (?dId) dId == driverId;
        case null false;
      };
    }).map<RideTypes.Ride, RideTypes.RidePublic>(func(r) { toPublic(r) }).toArray();
  };

  public func updateRideStatus(
    rides : List.List<RideTypes.Ride>,
    id : CommonTypes.RideId,
    status : CommonTypes.RideStatus,
    driverId : ?CommonTypes.DriverId,
  ) : Bool {
    switch (rides.find(func(r) { r.id == id })) {
      case (?r) {
        r.status := status;
        switch (driverId) {
          case (?dId) r.driverId := ?dId;
          case null {};
        };
        true;
      };
      case null false;
    };
  };

  public func completeRide(
    rides : List.List<RideTypes.Ride>,
    id : CommonTypes.RideId,
    fare : Float,
  ) : ?RideTypes.RidePublic {
    switch (rides.find(func(r) { r.id == id })) {
      case (?r) {
        r.status := #Completed;
        r.fare := fare;
        r.completedAt := ?(Time.now());
        ?(toPublic(r));
      };
      case null null;
    };
  };

  public func rateRide(
    rides : List.List<RideTypes.Ride>,
    id : CommonTypes.RideId,
    rating : Nat,
    feedback : ?Text,
  ) : Bool {
    switch (rides.find(func(r) { r.id == id })) {
      case (?r) {
        r.rating := ?rating;
        r.feedback := feedback;
        true;
      };
      case null false;
    };
  };

  public func estimateFare(
    pickupLocation : CommonTypes.Location,
    dropLocation : CommonTypes.Location,
    vehicleType : CommonTypes.VehicleType,
    nearbyDriverCount : Nat,
  ) : RideTypes.FareEstimate {
    let dist = calcDistance(pickupLocation, dropLocation);
    let (base, perKm) = fareConfig(vehicleType);
    let fare = base + perKm * dist;
    let etaMinutes : Nat = if (nearbyDriverCount > 0) 3 else 8;
    {
      vehicleType;
      estimatedFare = fare;
      estimatedDistance = dist;
      estimatedEta = etaMinutes;
      nearbyDrivers = nearbyDriverCount;
    };
  };

  public func generateOtp() : Text {
    // Deterministic 4-digit pseudo-OTP from timestamp
    let t = Time.now();
    let n = (if (t < 0) (-t) else t).toNat() % 9000 + 1000;
    n.toText();
  };

  public func toPublic(ride : RideTypes.Ride) : RideTypes.RidePublic {
    {
      id = ride.id;
      customerId = ride.customerId;
      driverId = ride.driverId;
      pickupLocation = ride.pickupLocation;
      dropLocation = ride.dropLocation;
      vehicleType = ride.vehicleType;
      status = ride.status;
      fare = ride.fare;
      distance = ride.distance;
      paymentMethod = ride.paymentMethod;
      otp = ride.otp;
      rating = ride.rating;
      feedback = ride.feedback;
      createdAt = ride.createdAt;
      completedAt = ride.completedAt;
    };
  };
};
