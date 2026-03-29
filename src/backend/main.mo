import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  // Types
  type Project = {
    title : Text;
    category : Text;
    description : Text;
    tags : [Text];
  };

  type Review = {
    clientName : Text;
    company : Text;
    rating : Nat;
    reviewText : Text;
    projectType : Text;
  };

  public type ContactSubmission = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Service = {
    name : Text;
    priceINR_min : Nat;
    priceINR_max : Nat;
    priceUSD_min : Nat;
    priceUSD_max : Nat;
  };

  // Persistent Contact Submissions
  let submissions = Map.empty<Nat, ContactSubmission>();
  var nextSubmissionId = 0;

  public shared ({ caller }) func submitContact(form : ContactSubmission) : async Nat {
    let id = nextSubmissionId;
    let submission : ContactSubmission = {
      form with
      timestamp = Time.now();
    };
    submissions.add(id, submission);
    nextSubmissionId += 1;
    id;
  };

  // Admin: Get all submissions
  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.values().toArray();
  };

  // Hardcoded Seed Data
  module SeedData {
    public func getProjects() : [Project] {
      [
        {
          title = "Logo Redesign";
          category = "Logo";
          description = "Modern, minimalistic logo for tech startup using negative space.";
          tags = ["Logo", "Minimal", "Negative Space"];
        },
        {
          title = "Social Media Campaign";
          category = "Social Media";
          description = "Coordinated Instagram, Facebook, and Twitter graphics for product launch.";
          tags = ["Social Media", "Branding", "Marketing"];
        },
        {
          title = "Brand Guidelines";
          category = "Branding";
          description = "Comprehensive brand kit with logo, color palette, and typography.";
          tags = ["Branding", "Logo", "Style Guide"];
        },
        {
          title = "Thumbnail Design";
          category = "Thumbnail";
          description = "Eye-catching YouTube thumbnails focused on increasing click through rate.";
          tags = ["Thumbnail", "YouTube", "CTR"];
        },
        {
          title = "Custom Illustration";
          category = "Logo";
          description = "Vector artwork for t-shirts and merchandise.";
          tags = ["Logo", "Vector", "Illustration"];
        },
        {
          title = "Social Media Templates";
          category = "Social Media";
          description = "Reusable template package for influencer marketing agency.";
          tags = ["Social Media", "Templates", "Influencer"];
        },
      ];
    };

    public func getReviews() : [Review] {
      [
        {
          clientName = "Jessica Lee";
          company = "Starlit Media";
          rating = 5;
          reviewText = "Amazing work! The branding project exceeded our expectations!";
          projectType = "Branding";
        },
        {
          clientName = "Rahul Patel";
          company = "Eco Energy Solutions";
          rating = 4;
          reviewText = "Logo design was great but needed a few revisions. Still very happy with the result!";
          projectType = "Logo";
        },
        {
          clientName = "Maria Sanchez";
          company = "MonoRail Inc";
          rating = 5;
          reviewText = "Professional and creative! Social media graphics helped boost engagement.";
          projectType = "Social Media";
        },
        {
          clientName = "William Chen";
          company = "Foodie Finders";
          rating = 5;
          reviewText = "Fast delivery and high quality work - will collaborate again!";
          projectType = "Thumbnail";
        },
        {
          clientName = "Nina Sharma";
          company = "UrbanDesign Studio";
          rating = 5;
          reviewText = "Unique illustrations, especially impressed by the vector artwork.";
          projectType = "Logo";
        },
        {
          clientName = "Arjun Mehta";
          company = "TrendX Marketing";
          rating = 4;
          reviewText = "Super responsive designer! Outstanding social media templates.";
          projectType = "Social Media";
        },
      ];
    };

    public func getServices() : [Service] {
      [
        {
          name = "Logo Design";
          priceINR_min = 1500;
          priceINR_max = 4500;
          priceUSD_min = 20;
          priceUSD_max = 60;
        },
        {
          name = "Branding Project";
          priceINR_min = 6000;
          priceINR_max = 12000;
          priceUSD_min = 80;
          priceUSD_max = 160;
        },
        {
          name = "Social Media Graphics";
          priceINR_min = 850;
          priceINR_max = 2700;
          priceUSD_min = 12;
          priceUSD_max = 36;
        },
        {
          name = "YouTube Thumbnails";
          priceINR_min = 500;
          priceINR_max = 1100;
          priceUSD_min = 7;
          priceUSD_max = 15;
        },
      ];
    };
  };

  // Seed Data Queries
  public query ({ caller }) func getPortfolioProjects() : async [Project] {
    SeedData.getProjects();
  };

  public query ({ caller }) func getClientReviews() : async [Review] {
    SeedData.getReviews();
  };

  public query ({ caller }) func getPricing() : async [Service] {
    SeedData.getServices();
  };
};
