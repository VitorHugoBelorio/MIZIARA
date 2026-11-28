using Miziara.Server.Application.Models;

namespace Miziara.Server.Application.Abstractions.Services;

public interface IApplicationStatusService
{
    ApplicationStatus GetStatus();
}
