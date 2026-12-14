using Microsoft.EntityFrameworkCore;
using Wishlist.Api.Infrastructure;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();

var connectionString = builder.Configuration.GetConnectionString("Wishlist");
if (!string.IsNullOrWhiteSpace(connectionString))
{
    builder.Services.AddDbContext<WishlistDbContext>(options =>
        options.UseSqlServer(connectionString));
}

if (builder.Environment.IsDevelopment())
{
    builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod()));
}

var app = builder.Build();
if (app.Environment.IsDevelopment()) app.UseCors();

app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/health", (IConfiguration configuration) => Results.Ok(new
{
    application = "Wishlist",
    status = "ok",
    environment = app.Environment.EnvironmentName,
    databaseConfigured = !string.IsNullOrWhiteSpace(configuration.GetConnectionString("Wishlist"))
})).WithName("GetHealth");

app.MapFallbackToFile("index.html");
app.Run();