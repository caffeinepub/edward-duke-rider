


actor {
  public type RiderProfile = {
    name : Text;
    bio : Text;
    tagline : Text;
  };

  public type BikeSpecs = {
    model : Text;
    year : Int;
    engine : Text;
    power : Text;
    topSpeed : Int;
  };

  public type RiderStats = {
    totalKm : Int;
    maxSpeed : Int;
    totalRides : Int;
  };

  public type GalleryItem = {
    title : Text;
    location : Text;
    description : Text;
  };

  let riderProfile : RiderProfile = {
    name = "John Doe";
    bio = "Passionate biker and adventurer.";
    tagline = "Live to ride, ride to live.";
  };

  let bikeSpecs : BikeSpecs = {
    model = "Yamaha MT-09";
    year = 2021;
    engine = "847cc, 3-cylinder";
    power = "115 HP";
    topSpeed = 225;
  };

  let riderStats : RiderStats = {
    totalKm = 25000;
    maxSpeed = 225;
    totalRides = 300;
  };

  let gallery : [GalleryItem] = [
    {
      title = "Mountain Ride";
      location = "Alps";
      description = "Conquering the alpine roads.";
    },
    {
      title = "Desert Adventure";
      location = "Sahara";
      description = "Riding through the desert sands.";
    },
  ];

  public query ({ caller }) func getRiderProfile() : async RiderProfile {
    riderProfile;
  };

  public query ({ caller }) func getBikeSpecs() : async BikeSpecs {
    bikeSpecs;
  };

  public query ({ caller }) func getRiderStats() : async RiderStats {
    riderStats;
  };

  public query ({ caller }) func getGallery() : async [GalleryItem] {
    gallery;
  };
};
