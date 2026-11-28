using Microsoft.EntityFrameworkCore;

namespace Miziara.Server.Infrastructure.Persistence;

public sealed class MiziaraDbContext(DbContextOptions<MiziaraDbContext> options)
    : DbContext(options)
{
    // Os DbSets e mapeamentos serao adicionados depois da modelagem do banco.
}
