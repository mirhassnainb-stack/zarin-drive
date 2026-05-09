import List "mo:core/List";
import WalletLib "../lib/wallet";
import WalletTypes "../types/wallet";
import CommonTypes "../types/common";

mixin (
  transactions : List.List<WalletTypes.WalletTransaction>,
  walletState : { var nextTransactionId : Nat },
) {
  public query func getWalletTransactions(
    userId : Nat,
    userType : CommonTypes.UserType,
  ) : async [WalletTypes.WalletTransactionPublic] {
    WalletLib.getUserTransactions(transactions, userId, userType);
  };
};
