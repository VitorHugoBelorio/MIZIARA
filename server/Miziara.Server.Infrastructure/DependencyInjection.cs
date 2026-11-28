using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Miziara.Server.Application.Abstractions.Persistence;
using Miziara.Server.Infrastructure.Persistence;

namespace Miziara.Server.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        string? sqlServerConnectionString)
    {
        if (string.IsNullOrWhiteSpace(sqlServerConnectionString))
        {
            return services;
        }

        services.AddDbContext<MiziaraDbContext>(options =>
            options.UseSqlServer(sqlServerConnectionString));
        services.AddScoped<IUnitOfWork, UnitOfWork>();

        return services;
    }
}
