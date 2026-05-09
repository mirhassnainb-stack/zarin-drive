import CommonTypes "common";

module {
  public type Customer = {
    id : CommonTypes.CustomerId;
    var name : Text;
    var phone : Text;
    var email : Text;
    var walletBalance : Float;
    var profilePicture : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type CustomerPublic = {
    id : CommonTypes.CustomerId;
    name : Text;
    phone : Text;
    email : Text;
    walletBalance : Float;
    profilePicture : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type SavedPlace = {
    id : Nat;
    customerId : CommonTypes.CustomerId;
    placeLabel : Text;
    location : CommonTypes.Location;
  };

  public type CreateCustomerRequest = {
    name : Text;
    phone : Text;
    email : Text;
    password : Text;
  };

  public type LoginCustomerRequest = {
    phone : Text;
    password : Text;
  };
};
