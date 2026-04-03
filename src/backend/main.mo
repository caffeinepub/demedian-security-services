import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";

actor {
  type Enquiry = {
    name : Text;
    phone : Text;
    email : Text;
    serviceRequired : Text;
    message : Text;
    timestamp : Int;
  };

  module Enquiry {
    public func compareByTimestamp(enquiry1 : Enquiry, enquiry2 : Enquiry) : Order.Order {
      Int.compare(enquiry2.timestamp, enquiry1.timestamp);
    };
  };

  let enquiries = Map.empty<Nat, Enquiry>();
  var enquiryId = 0;

  public shared ({ caller }) func submitEnquiry(name : Text, phone : Text, email : Text, serviceRequired : Text, message : Text) : async Nat {
    enquiryId += 1;
    let newEnquiry : Enquiry = {
      name;
      phone;
      email;
      serviceRequired;
      message;
      timestamp = Time.now();
    };
    enquiries.add(enquiryId, newEnquiry);
    enquiryId;
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.values().toArray().sort(Enquiry.compareByTimestamp);
  };

  public query ({ caller }) func getEnquiry(id : Nat) : async Enquiry {
    switch (enquiries.get(id)) {
      case (null) { Runtime.trap("Enquiry not found") };
      case (?enquiry) { enquiry };
    };
  };
};
