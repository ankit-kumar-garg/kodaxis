---
name: dotnet
description: C#/.NET and ASP .NET Core conventions and testing practices (xUnit, WebApplicationFactory, EF Core). Use when designing, writing, testing or reviewing .NET code.
---

# .NET conventions

Always prefer the conventions already in the repo. These are the defaults when there are none.

## Code
- Enable nullable reference types; avoid `!` (null-forgiving) unless justified.
- `async`/`await` all the way; pass `CancellationToken`; never `.Result` / `.Wait()`.
- Dependency injection via constructor; register services at startup (or in an extension method).
- Keep controllers / minimal-API handlers thin: validate -> call a service -> map to DTO.
- Never expose EF entities from the API — use DTOs/records.
- Validate input (DataAnnotations or FluentValidation if already used). Return
  `ProblemDetails` for errors (400/404/409), not raw exceptions.
- Use `ILogger<T>` with structured logging: `_logger.LogInformation("Order {OrderId} created", id)`.
- Options pattern (`IOptions<T>`) for configuration. Sensitive values never live in source files.

## Data (EF Core)
- `AsNoTracking()` for read-only queries; project with `Select` to DTOs.
- Never build SQL with string concatenation. `FromSqlInterpolated` if raw SQL is needed.
- Schema changes are made as a new EF Core migration. Applying it to a
  database is the human's call.

## Security
- `[Authorize]` on endpoints by default; check resource ownership, not just login.
- No sensitive values in committed configuration files.

## Testing
- Framework: whatever the repo uses; default **xUnit**.
- Name: `MethodOrScenario_Condition_ExpectedResult` (prefix with `AC1_` when tied to a criterion).
- Arrange / Act / Assert, one behaviour per test.
- Unit tests: mock only external boundaries (prefer NSubstitute or Moq if already present).
- API tests: `WebApplicationFactory<Program>` + `HttpClient`; replace the DB with SQLite
  in-memory or Testcontainers if the repo already uses them.
- Build and run tests with the commands in the project profile; to run a single test, use the test runner's name filter.
