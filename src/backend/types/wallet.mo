import CommonTypes "common";

module {
  public type WalletTransaction = {
    id : CommonTypes.TransactionId;
    userId : Nat;
    userType : CommonTypes.UserType;
    var amount : Float;
    transactionType : CommonTypes.TransactionType;
    description : Text;
    timestamp : CommonTypes.Timestamp;
  };

  public type WalletTransactionPublic = {
    id : CommonTypes.TransactionId;
    userId : Nat;
    userType : CommonTypes.UserType;
    amount : Float;
    transactionType : CommonTypes.TransactionType;
    description : Text;
    timestamp : CommonTypes.Timestamp;
  };
};
