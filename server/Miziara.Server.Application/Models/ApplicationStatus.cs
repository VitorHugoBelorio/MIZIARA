namespace Miziara.Server.Application.Models;

public sealed record ApplicationStatus(
    string Status,
    DateTimeOffset Timestamp);
