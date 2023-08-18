namespace MontiPallidiWebsiteCore.Models
{
    public class Localization
    {
        public string Locale { get; set; } = "";
        public Head Head { get; set; } = new();
        public Header Header { get; set; } = new();
        public MainSection MainSection { get; set; } = new();
        public RoomsSection RoomsSection { get; set; } = new();
        public Room DoubleRoom { get; set; } = new();
        public Room EconomyRoom { get; set; } = new();
        public Room TripleRoom { get; set; } = new();
        public Room AlpineRoom { get; set; } = new();
        public Room Apartment { get; set; } = new();
        public NatureSection NatureSection { get; set; } = new();
        public RestaurantSection RestaurantSection { get; set; } = new();
        public List<Dish> Dishes { get; set; } = new();
        public HistorySection HistorySection { get; set; } = new();
        public ShuttleSection ShuttleSection { get; set; } = new();
        public ActivitiesSection ActivitiesSection { get; set; } = new();
        public List<SeasonActivitiesGroup> SeasonActivities { get; set; } = new();
        public ContactUs ContactUs { get; set; } = new();
        public Footer Footer { get; set; } = new();
        public string Dismiss { get; set; } = "";
        public Error Error { get; set; } = new();
    }

    public class Head
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
    }

    public class Header
    {
        public string Rooms { get; set; } = "";
        public string Restaurant { get; set; } = "";
        public string Rifugio { get; set; } = "";
        public string Activities { get; set; } = "";
        public string BookNow { get; set; } = "";
    }

    public class MainSection
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
    }

    public class RoomsSection
    {
        public string Title { get; set; } = "";
        public string Headline { get; set; } = "";
        public string Description { get; set; } = "";
        public string GoToRooms { get; set; } = "";
        public string BestSeller { get; set; } = "";
        public string Services { get; set; } = "";
    }

    public class Room
    {
        public string Name { get; set; } = "";
        public string Occupancy { get; set; } = "";
        public string Description { get; set; } = "";
        public List<string> Services { get; set; } = new();
    }

    public class NatureSection
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
    }

    public class RestaurantSection
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public string DishesTitle { get; set; } = "";
    }

    public class Dish
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Description { get; set; } = "";
    }

    public class HistorySection
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
    }

    public class ShuttleSection
    {
        public string Title { get; set; } = "";
        public string DescriptionPart1 { get; set; } = "";
        public string DescriptionPart2 { get; set; } = "";
        public string DescriptionPart3 { get; set; } = "";
        public List<string> Steps { get; set; } = new();
    }

    public class ActivitiesSection
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public string SubTitle { get; set; } = "";
        public string DiscoverMore { get; set; } = "";
    }

    public class SeasonActivitiesGroup
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string IconName { get; set; } = "";
        public string Description { get; set; } = "";
        public List<Activity> Activities { get; set; } = new();
    }

    public class Activity
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Description { get; set; } = "";
        public string Url { get; set; } = "";
    }

    public class ContactUs
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public string SubTitle { get; set; } = "";
        public string Name { get; set; } = "";
        public string Email { get; set; } = "";
        public string Request { get; set; } = "";
        public string Send { get; set; } = "";
        public string SentSuccessfully { get; set; } = "";
    }

    public class Footer
    {
        public string Title { get; set; } = "";
        public string Address { get; set; } = "";
    }

    public class Error
    {
        public string Title { get; set; } = "";
        public string Headline { get; set; } = "";
    }
}