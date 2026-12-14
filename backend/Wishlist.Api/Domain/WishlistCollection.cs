namespace Wishlist.Api.Domain;

public sealed class WishlistCollection
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Name { get; set; }
    public string? Description { get; set; }
    public string? CoverImageUrl { get; set; }
    public string? ThemeKey { get; set; }
    public bool IsPublic { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}