namespace MontiPallidiWebsite.Models
{
    public class Localization
    {
        public string Locale { get; set; } = "";
        public Head Head { get; set; } = new Head();
        public Header Header { get; set; } = new Header();
        public MainSection MainSection { get; set; } = new MainSection();
    }

    public class Head
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
    }

    public class Header
    {
        public string Home { get; set; } = "";
        public string Rifugio { get; set; } = "";
        public string Activities { get; set; } = "";
        public string ContactUs { get; set; } = "";
        public string BookNow { get; set; } = "";
    }

    public class MainSection
    {
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
    }
}