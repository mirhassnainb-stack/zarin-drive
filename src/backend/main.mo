import List "mo:core/List";
import Time "mo:core/Time";
import CustomerTypes "types/customers";
import DriverTypes "types/drivers";
import RideTypes "types/rides";
import WalletTypes "types/wallet";
import NotificationTypes "types/notifications";
import CustomerLib "lib/customers";
import DriverLib "lib/drivers";
import RideLib "lib/rides";
import WalletLib "lib/wallet";
import NotificationLib "lib/notifications";
import CustomersMixin "mixins/customers-api";
import DriversMixin "mixins/drivers-api";
import RidesMixin "mixins/rides-api";
import WalletMixin "mixins/wallet-api";
import NotificationsMixin "mixins/notifications-api";
import CommonTypes "types/common";

actor {
  // Customer state
  let customers = List.empty<CustomerTypes.Customer>();
  let savedPlaces = List.empty<CustomerTypes.SavedPlace>();
  let customerState = { var nextCustomerId = 0; var nextPlaceId = 0 };

  // Driver state
  let drivers = List.empty<DriverTypes.Driver>();
  let driverLocations = List.empty<DriverTypes.DriverLocation>();

  // Ride state
  let rides = List.empty<RideTypes.Ride>();
  let rideState = { var nextRideId = 0 };

  // Wallet state
  let transactions = List.empty<WalletTypes.WalletTransaction>();
  let walletState = { var nextTransactionId = 0 };

  // Notification state
  let notifications = List.empty<NotificationTypes.Notification>();
  let notificationState = { var nextNotificationId = 0 };

  // ── Seed mock data ──────────────────────────────────────────────────────────

  // 5 pre-seeded drivers (Gwadar names, activation codes)
  do {
    let seedDrivers : [(Text, Text, Text, CommonTypes.VehicleType, Text, Text, Float, Nat)] = [
      ("Zubair Baloch", "0320-1234567", "ZRN-101", #Car, "ABC-123", "42201-1234567-1", 4.8, 72),
      ("Naveed Ahmed", "0321-9876543", "ZRN-202", #Bike, "XYZ-456", "42201-9876543-2", 4.6, 35),
      ("Hamid Mengal", "0333-5551234", "ZRN-303", #Rickshaw, "RCK-789", "42201-5551234-3", 4.5, 18),
      ("Rashid Gichki", "0312-7778888", "ZRN-404", #PremiumCar, "PRE-321", "42201-7778888-4", 4.9, 210),
      ("Imran Dashti", "0345-3334455", "ZRN-505", #Car, "CAR-654", "42201-3334455-5", 4.7, 88),
    ];
    var driverId = 0;
    for ((name, phone, code, vType, vNum, cnic, rating, totalRides) in seedDrivers.values()) {
      let rank : CommonTypes.DriverRank = if (totalRides >= 150) #Platinum else if (totalRides >= 50) #Diamond else #Gold;
      let driver : DriverTypes.Driver = {
        id = driverId;
        var name;
        var phone;
        var vehicleType = vType;
        var vehicleNumber = vNum;
        var cnic;
        activationCode = code;
        var status = #Online;
        var walletBalance = 0.0;
        var dailyEarnings = 0.0;
        var weeklyEarnings = 0.0;
        var rating;
        var totalRides;
        var rank;
        var profilePicture = "";
        createdAt = Time.now();
      };
      drivers.add(driver);
      // Seed driver locations around Gwadar
      let lats = [25.1216, 25.1280, 25.1350, 25.1150, 25.1400];
      let lons = [62.3254, 62.3300, 62.3180, 62.3400, 62.3100];
      let addrs = [
        "Gwadar Port Area", "Pasni Road", "Jinnah Avenue",
        "Marine Drive", "New Town Gwadar",
      ];
      driverLocations.add({
        driverId;
        var location = { latitude = lats[driverId]; longitude = lons[driverId]; address = addrs[driverId] };
        var vehicleType = vType;
        updatedAt = Time.now();
      });
      driverId += 1;
    };
  };

  // 3 pre-seeded customers
  do {
    let seedCustomers : [(Text, Text, Text)] = [
      ("Ali Hassan", "0300-1111111", "ali@example.com"),
      ("Sara Khan", "0311-2222222", "sara@example.com"),
      ("Omar Baloch", "0322-3333333", "omar@example.com"),
    ];
    var cId = 0;
    for ((name, phone, email) in seedCustomers.values()) {
      let req : CustomerTypes.CreateCustomerRequest = { name; phone; email; password = "pass123" };
      ignore CustomerLib.createCustomer(customers, customerState, req);
      // Give each customer a wallet balance
      ignore CustomerLib.addWalletBalance(customers, cId, 500.0);
      cId += 1;
    };
  };

  // Seed some completed rides for history
  do {
    let pickupGwadar : CommonTypes.Location = {
      latitude = 25.1216; longitude = 62.3254; address = "Gwadar Port";
    };
    let dropFateh : CommonTypes.Location = {
      latitude = 25.1350; longitude = 62.3180; address = "Jinnah Avenue";
    };
    let dropSurbandar : CommonTypes.Location = {
      latitude = 25.0800; longitude = 62.4000; address = "Surbandar";
    };
    // Customer 0 - completed car ride
    let req0 : RideTypes.BookRideRequest = {
      customerId = 0;
      pickupLocation = pickupGwadar;
      dropLocation = dropFateh;
      vehicleType = #Car;
      paymentMethod = #Cash;
    };
    let ride0 = RideLib.bookRide(rides, rideState, req0);
    ignore RideLib.updateRideStatus(rides, ride0.id, #Completed, ?0);
    ignore RideLib.completeRide(rides, ride0.id, 220.0);
    // Customer 1 - completed bike ride
    let req1 : RideTypes.BookRideRequest = {
      customerId = 1;
      pickupLocation = pickupGwadar;
      dropLocation = dropSurbandar;
      vehicleType = #Bike;
      paymentMethod = #Wallet;
    };
    let ride1 = RideLib.bookRide(rides, rideState, req1);
    ignore RideLib.updateRideStatus(rides, ride1.id, #Completed, ?1);
    ignore RideLib.completeRide(rides, ride1.id, 160.0);
    // Customer 2 - completed premium ride
    let req2 : RideTypes.BookRideRequest = {
      customerId = 2;
      pickupLocation = dropFateh;
      dropLocation = pickupGwadar;
      vehicleType = #PremiumCar;
      paymentMethod = #JazzCash;
    };
    let ride2 = RideLib.bookRide(rides, rideState, req2);
    ignore RideLib.updateRideStatus(rides, ride2.id, #Completed, ?3);
    ignore RideLib.completeRide(rides, ride2.id, 380.0);
  };

  // ── Include domain mixins ────────────────────────────────────────────────────
  include CustomersMixin(customers, savedPlaces, customerState);
  include DriversMixin(drivers, driverLocations);
  include RidesMixin(rides, rideState);
  include WalletMixin(transactions, walletState);
  include NotificationsMixin(notifications, notificationState);

  // ── Orchestrated composite actions ─────────────────────────────────────────

  // Accept ride: assign driver, update status, notify customer
  public func acceptRide(rideId : CommonTypes.RideId, driverId : CommonTypes.DriverId) : async Bool {
    let ok = RideLib.updateRideStatus(rides, rideId, #Accepted, ?driverId);
    if (ok) {
      ignore DriverLib.updateDriverStatus(drivers, driverId, #OnRide);
      // Notify the customer
      switch (RideLib.getRide(rides, rideId)) {
        case (?ride) {
          ignore NotificationLib.createNotification(
            notifications, notificationState, ride.customerId, #Customer,
            "Driver On the Way",
            "Your driver has accepted the ride and is heading to your pickup point.",
            #Ride,
          );
        };
        case null {};
      };
    };
    ok;
  };

  // Reject ride: set back to searching
  public func rejectRide(rideId : CommonTypes.RideId, _driverId : CommonTypes.DriverId) : async Bool {
    RideLib.updateRideStatus(rides, rideId, #Searching, null);
  };

  // Get active ride for a customer
  public query func getActiveRide(customerId : CommonTypes.CustomerId) : async ?RideTypes.RidePublic {
    let customerRides = RideLib.getCustomerRides(rides, customerId);
    var activeRide : ?RideTypes.RidePublic = null;
    for (r in customerRides.values()) {
      switch (r.status) {
        case (#Completed) {};
        case (#Cancelled) {};
        case (_) { activeRide := ?r };
      };
    };
    activeRide;
  };

  // Get ride history for customer or driver
  public query func getRideHistory(userId : Nat, userType : CommonTypes.UserType) : async [RideTypes.RidePublic] {
    switch (userType) {
      case (#Customer) {
        RideLib.getCustomerRides(rides, userId);
      };
      case (#Driver) {
        RideLib.getDriverRides(rides, userId);
      };
    };
  };

  // Top-up wallet: credit balance + record transaction + notify
  public func topUpWallet(userId : Nat, userType : CommonTypes.UserType, amount : Float) : async Bool {
    let ok = switch (userType) {
      case (#Customer) CustomerLib.addWalletBalance(customers, userId, amount);
      case (#Driver) DriverLib.creditDriverEarnings(drivers, userId, amount);
    };
    if (ok) {
      ignore WalletLib.recordTransaction(
        transactions, walletState, userId, userType, amount, #Credit,
        "Wallet top-up: Rs. " # debug_show(amount),
      );
      ignore NotificationLib.createNotification(
        notifications, notificationState, userId, userType,
        "Wallet Credited",
        "Rs. " # debug_show(amount) # " added to your wallet.",
        #Wallet,
      );
    };
    ok;
  };

  // Deduct wallet balance + record transaction
  public func deductWalletBalance(userId : Nat, amount : Float) : async Bool {
    let ok = CustomerLib.deductWalletBalance(customers, userId, amount);
    if (ok) {
      ignore WalletLib.recordTransaction(
        transactions, walletState, userId, #Customer, amount, #Debit,
        "Ride payment: Rs. " # debug_show(amount),
      );
    };
    ok;
  };

  // Get wallet balance
  public query func getWalletBalance(userId : Nat, userType : CommonTypes.UserType) : async Float {
    switch (userType) {
      case (#Customer) {
        switch (CustomerLib.getCustomer(customers, userId)) {
          case (?c) c.walletBalance;
          case null 0.0;
        };
      };
      case (#Driver) {
        switch (DriverLib.getDriver(drivers, userId)) {
          case (?d) d.walletBalance;
          case null 0.0;
        };
      };
    };
  };

  // Get transaction history
  public query func getTransactionHistory(userId : Nat, userType : CommonTypes.UserType) : async [WalletTypes.WalletTransactionPublic] {
    WalletLib.getUserTransactions(transactions, userId, userType);
  };
};
