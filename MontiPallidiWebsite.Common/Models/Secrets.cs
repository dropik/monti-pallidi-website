namespace MontiPallidiWebsite.Common.Models
{
    public class Secrets
    {
		public string RecaptchaSiteKey { get; set; } = "";
		public string RecaptchaSecretKey { get; set; } = "";
		public string SmtpServer { get; set; } = "";
		public int SmtpPort { get; set; }
		public string SmtpUsername { get; set; } = "";
		public string SmtpPassword { get; set; } = "";
		public string RequestSenderName { get; set; } = "";
		public string RequestDestinationName { get; set; } = "";
		public string RequestDestinationAddress { get; set; } = "";
		public string MapsApiKey { get; set; } = "";
    }
}
