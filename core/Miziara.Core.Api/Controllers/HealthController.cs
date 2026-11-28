using Microsoft.AspNetCore.Mvc;
using Miziara.Server.Application.Abstractions.Services;
using Miziara.Server.Application.Models;

namespace Miziara.Core.Api.Controllers;

[ApiController]
[Route("api/health")]
public sealed class HealthController(
    IApplicationStatusService applicationStatusService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<ApplicationStatus>(StatusCodes.Status200OK)]
    public ActionResult<ApplicationStatus> Get() =>
        Ok(applicationStatusService.GetStatus());
}
