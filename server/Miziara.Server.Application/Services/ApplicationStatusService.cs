using Miziara.Server.Application.Abstractions.Services;
using Miziara.Server.Application.Models;

namespace Miziara.Server.Application.Services;

internal sealed class ApplicationStatusService : IApplicationStatusService
{
    public ApplicationStatus GetStatus() =>
        new("healthy", DateTimeOffset.UtcNow);
}
