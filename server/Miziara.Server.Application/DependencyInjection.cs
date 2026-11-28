using Microsoft.Extensions.DependencyInjection;
using Miziara.Server.Application.Abstractions.Services;
using Miziara.Server.Application.Services;

namespace Miziara.Server.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddSingleton<IApplicationStatusService, ApplicationStatusService>();
        return services;
    }
}
