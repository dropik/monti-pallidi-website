using hbehr.recaptcha;
using hbehr.recaptcha.Exceptions;
using MailKit.Net.Smtp;
using MimeKit;
using MontiPallidiWebsite.Models;
using System;
using System.Configuration;
using System.Threading.Tasks;
using System.Web.Http;

namespace MontiPallidiWebsite.Controllers.Api
{
    public class EmailController : ApiController
    {
        [HttpPost]
        public async Task<IHttpActionResult> SendEmail([FromBody] EmailDTO email)
        {
            try
            {
                var isCaptchaValid = await ReCaptcha.ValidateCaptchaAsync(email.RecaptchaToken);
                if ( !isCaptchaValid)
                {
                    return BadRequest("ReCaptcha is invalid!"); 
                }
                using (var client = new SmtpClient())
                {
                    var server = ConfigurationManager.AppSettings["smtp_server"];
                    var port = int.Parse(ConfigurationManager.AppSettings["smtp_port"]);
                    var username = ConfigurationManager.AppSettings["smtp_username"];
                    var password = ConfigurationManager.AppSettings["smtp_password"];
                    var myName = ConfigurationManager.AppSettings["request_receiver_name"];

                    await client.ConnectAsync(server, port, MailKit.Security.SecureSocketOptions.SslOnConnect);
                    await client.AuthenticateAsync(username, password);
                    var message = new MimeMessage();
                    message.From.Add(new MailboxAddress("Richieste", username));
                    message.To.Add(new MailboxAddress(myName, username));
                    message.Subject = $"Nuova richiesta da {email.Name}";
                    message.Body = new TextPart("html")
                    {
                        Text = $@"
<h1 style=""font-family: sans-serif; font-weight: normal; font-size: 36px; line-height: 44px; margin-bottom: 0;"">Hai ricevuto una nuova richiesta da <b>{email.Name}</b>!</h1>
<h2 style=""font-family: sans-serif; font-weight: normal; font-size: 22px; line-height: 28px; margin-top: 0;"">Puoi contattarlo/a all'indirizzo email <a href=""mailto:{email.Email}"">{email.Email}</a>.</h2>

<h3 style=""font-family: sans-serif; font-weight: bold; font-size: 16px; line-height: 24px; letter-spacing: 0.15px; margin-top: 48px; margin-bottom: 0;"">Il messaggio della richiesta:</h3>
<p style=""font-family: sans-serif; font-weight: normal; font-size: 16px; line-height: 24px; letter-spacing: 0.5px; white-space: pre-line; margin-top: 0;"">{email.Body}</p>
",
                    };
                    await client.SendAsync(message);
                }

                return Ok("Mail sent!");
            }
            catch (ReCaptchaException)
            {
                return BadRequest("Recaptcha is invalid!");
            }
            catch (Exception)
            {
                return BadRequest("Error occured during sending an email.");
            }
        }
    }
}