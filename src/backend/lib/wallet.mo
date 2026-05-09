import List "mo:core/List";
import Time "mo:core/Time";
import WalletTypes "../types/wallet";
import CommonTypes "../types/common";

module {
  public func recordTransaction(
    transactions : List.List<WalletTypes.WalletTransaction>,
    state : { var nextTransactionId : Nat },
    userId : Nat,
    userType : CommonTypes.UserType,
    amount : Float,
    transactionType : CommonTypes.TransactionType,
    description : Text,
  ) : WalletTypes.WalletTransactionPublic {
    let id = state.nextTransactionId;
    state.nextTransactionId += 1;
    let tx : WalletTypes.WalletTransaction = {
      id;
      userId;
      userType;
      var amount;
      transactionType;
      description;
      timestamp = Time.now();
    };
    transactions.add(tx);
    toPublic(tx);
  };

  public func getUserTransactions(
    transactions : List.List<WalletTypes.WalletTransaction>,
    userId : Nat,
    userType : CommonTypes.UserType,
  ) : [WalletTypes.WalletTransactionPublic] {
    transactions.filter(func(tx) {
      tx.userId == userId and tx.userType == userType;
    }).map<WalletTypes.WalletTransaction, WalletTypes.WalletTransactionPublic>(func(tx) { toPublic(tx) }).toArray();
  };

  public func toPublic(tx : WalletTypes.WalletTransaction) : WalletTypes.WalletTransactionPublic {
    {
      id = tx.id;
      userId = tx.userId;
      userType = tx.userType;
      amount = tx.amount;
      transactionType = tx.transactionType;
      description = tx.description;
      timestamp = tx.timestamp;
    };
  };
};
