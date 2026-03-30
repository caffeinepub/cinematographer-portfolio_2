import Map "mo:core/Map";
import Order "mo:core/Order";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Nat "mo:core/Nat";

actor {
  // Include authorization and storage mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // TYPES
  type Inquiry = {
    id : Nat;
    name : Text;
    email : Text;
    projectType : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Project = {
    id : Nat;
    title : Text;
    category : Text;
    description : Text;
    featured : Bool;
    coverImage : ?Storage.ExternalBlob;
  };

  type Service = {
    id : Nat;
    title : Text;
    description : Text;
    iconName : Text;
  };

  type AboutInfo = {
    bio : Text;
    cvUrl : ?Storage.ExternalBlob;
    yearsExperience : Int;
  };

  module Project {
    public func compare(p1 : Project, p2 : Project) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };

    public func compareByTitle(p1 : Project, p2 : Project) : Order.Order {
      switch (Text.compare(p1.title, p2.title)) {
        case (#equal) { Nat.compare(p1.id, p2.id) };
        case (order) { order };
      };
    };
  };

  module Service {
    public func compare(s1 : Service, s2 : Service) : Order.Order {
      Nat.compare(s1.id, s2.id);
    };
  };

  // STORAGE
  let inquiries = Map.empty<Nat, Inquiry>();
  let projects = Map.empty<Nat, Project>();
  let services = Map.empty<Nat, Service>();

  // State vars
  var nextInquiryId = 1;
  var nextProjectId = 1;
  var nextServiceId = 1;
  var aboutInfo : AboutInfo = {
    bio = "";
    cvUrl = null;
    yearsExperience = 0;
  };

  // CONTACT INQUIRIES
  public shared ({ caller }) func submitInquiry(name : Text, email : Text, projectType : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      id = nextInquiryId;
      name;
      email;
      projectType;
      message;
      timestamp = Time.now();
    };
    inquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    inquiries.values().toArray();
  };

  // PROJECTS CRUD
  public shared ({ caller }) func createProject(title : Text, category : Text, description : Text, featured : Bool, coverImage : ?Storage.ExternalBlob) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    let project : Project = {
      id = nextProjectId;
      title;
      category;
      description;
      featured;
      coverImage;
    };
    projects.add(nextProjectId, project);
    nextProjectId += 1;
    nextProjectId - 1;
  };

  public shared ({ caller }) func updateProject(id : Nat, title : Text, category : Text, description : Text, featured : Bool, coverImage : ?Storage.ExternalBlob) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    if (not (projects.containsKey(id))) {
      Runtime.trap("Project not found");
    };
    let project : Project = {
      id;
      title;
      category;
      description;
      featured;
      coverImage;
    };
    projects.add(id, project);
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    projects.remove(id);
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    projects.values().toArray().sort(Project.compareByTitle);
  };

  public query ({ caller }) func getFeaturedProjects() : async [Project] {
    projects.values().toArray().filter(func(p) { p.featured }).sort();
  };

  // SERVICES CRUD
  public shared ({ caller }) func addService(title : Text, description : Text, iconName : Text) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    let service : Service = {
      id = nextServiceId;
      title;
      description;
      iconName;
    };
    services.add(nextServiceId, service);
    nextServiceId += 1;
    nextServiceId - 1;
  };

  public shared ({ caller }) func updateService(id : Nat, title : Text, description : Text, iconName : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    if (not (services.containsKey(id))) {
      Runtime.trap("Service not found");
    };
    let service : Service = {
      id;
      title;
      description;
      iconName;
    };
    services.add(id, service);
  };

  public shared ({ caller }) func deleteService(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    services.remove(id);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray().sort();
  };

  // ABOUT INFO
  public shared ({ caller }) func updateAboutInfo(bio : Text, cvUrl : ?Storage.ExternalBlob, yearsExperience : Int) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized. Admins only");
    };
    aboutInfo := {
      bio;
      cvUrl;
      yearsExperience;
    };
  };

  public query ({ caller }) func getAboutInfo() : async AboutInfo {
    aboutInfo;
  };
};
