using Miziara.Server.Application.Abstractions.Persistence;

namespace Miziara.Server.Infrastructure.Persistence;

internal sealed class UnitOfWork(MiziaraDbContext dbContext) : IUnitOfWork
{
    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default) =>
        dbContext.SaveChangesAsync(cancellationToken);
}
