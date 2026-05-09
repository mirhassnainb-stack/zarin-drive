import List "mo:core/List";
import CustomerLib "../lib/customers";
import CustomerTypes "../types/customers";
import CommonTypes "../types/common";

mixin (
  customers : List.List<CustomerTypes.Customer>,
  savedPlaces : List.List<CustomerTypes.SavedPlace>,
  customerState : { var nextCustomerId : Nat; var nextPlaceId : Nat },
) {
  public func createCustomer(req : CustomerTypes.CreateCustomerRequest) : async CustomerTypes.CustomerPublic {
    CustomerLib.createCustomer(customers, customerState, req);
  };

  public func loginCustomer(req : CustomerTypes.LoginCustomerRequest) : async ?CustomerTypes.CustomerPublic {
    CustomerLib.loginCustomer(customers, req);
  };

  public query func getCustomer(id : CommonTypes.CustomerId) : async ?CustomerTypes.CustomerPublic {
    CustomerLib.getCustomer(customers, id);
  };

  public func addCustomerWalletBalance(id : CommonTypes.CustomerId, amount : Float) : async Bool {
    CustomerLib.addWalletBalance(customers, id, amount);
  };

  public func addSavedPlace(
    customerId : CommonTypes.CustomerId,
    placeLabel : Text,
    location : CommonTypes.Location,
  ) : async CustomerTypes.SavedPlace {
    CustomerLib.addSavedPlace(savedPlaces, customerState, customerId, placeLabel, location);
  };

  public query func getSavedPlaces(customerId : CommonTypes.CustomerId) : async [CustomerTypes.SavedPlace] {
    CustomerLib.getSavedPlaces(savedPlaces, customerId);
  };
};
