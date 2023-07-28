using Persits.Email;
using System;
using System.Threading.Tasks;
using System.Web.Http;

namespace MontiPallidiWebsite.Controllers.Api
{
    public class EmailController : ApiController
    {
        public async Task<IHttpActionResult> SendEmail()
        {
            try
            {
                var mailSender = new MailSender();

                return Ok("Mail sent!");
            }
            catch (Exception)
            {
                return BadRequest("Error occured during sending an email.");
            }
        }
    }
}