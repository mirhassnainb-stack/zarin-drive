import List "mo:core/List";
import Time "mo:core/Time";
import CustomerTypes "../types/customers";
import CommonTypes "../types/common";

module {
  public func createCustomer(
    customers : List.List<CustomerTypes.Customer>,
    state : { var nextCustomerId : Nat },
    req : CustomerTypes.CreateCustomerRequest,
  ) : CustomerTypes.CustomerPublic {
    switch (customers.find(func(c) { c.phone == req.phone })) {
      case (?existing) toPublic(existing);
      case null {
        let id = state.nextCustomerId;
        state.nextCustomerId += 1;
        let customer : CustomerTypes.Customer = {
          id;
          var name = req.name;
          var phone = req.phone;
          var email = req.email;
          var walletBalance = 0.0;
          var profilePicture = "";
          createdAt = Time.now();
        };
        customers.add(customer);
        toPublic(customer);
      };
    };
  };

  public func loginCustomer(
    customers : List.List<CustomerTypes.Customer>,
    req : CustomerTypes.LoginCustomerRequest,
  ) : ?CustomerTypes.CustomerPublic {
    switch (customers.find(func(c) { c.phone == req.phone })) {
      case (?c) ?(toPublic(c));
      case null null;
    };
  };

  public func getCustomer(
    customers : List.List<CustomerTypes.Customer>,
    id : CommonTypes.CustomerId,
  ) : ?CustomerTypes.CustomerPublic {
    switch (customers.find(func(c) { c.id == id })) {
      case (?c) ?(toPublic(c));
      case null null;
    };
  };

  public func addWalletBalance(
    customers : List.List<CustomerTypes.Customer>,
    id : CommonTypes.CustomerId,
    amount : Float,
  ) : Bool {
    switch (customers.find(func(c) { c.id == id })) {
      case (?c) {
        c.walletBalance += amount;
        true;
      };
      case null false;
    };
  };

  public func deductWalletBalance(
    customers : List.List<CustomerTypes.Customer>,
    id : CommonTypes.CustomerId,
    amount : Float,
  ) : Bool {
    switch (customers.find(func(c) { c.id == id })) {
      case (?c) {
        if (c.walletBalance >= amount) {
          c.walletBalance -= amount;
          true;
        } else {
          false;
        };
      };
      case null false;
    };
  };

  public func addSavedPlace(
    savedPlaces : List.List<CustomerTypes.SavedPlace>,
    state : { var nextPlaceId : Nat },
    customerId : CommonTypes.CustomerId,
    placeLabel : Text,
    location : CommonTypes.Location,
  ) : CustomerTypes.SavedPlace {
    let id = state.nextPlaceId;
    state.nextPlaceId += 1;
    let place : CustomerTypes.SavedPlace = {
      id;
      customerId;
      placeLabel;
      location;
    };
    savedPlaces.add(place);
    place;
  };

  public func getSavedPlaces(
    savedPlaces : List.List<CustomerTypes.SavedPlace>,
    customerId : CommonTypes.CustomerId,
  ) : [CustomerTypes.SavedPlace] {
    savedPlaces.filter(func(p) { p.customerId == customerId }).toArray();
  };

  public func toPublic(customer : CustomerTypes.Customer) : CustomerTypes.CustomerPublic {
    {
      id = customer.id;
      name = customer.name;
      phone = customer.phone;
      email = customer.email;
      walletBalance = customer.walletBalance;
      profilePicture = customer.profilePicture;
      createdAt = customer.createdAt;
    };
  };
};
