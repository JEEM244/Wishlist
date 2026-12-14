namespace Wishlist.Api.Domain;

public enum ProductStatus { Pending = 0, Acquired = 1, Discarded = 2 }
public enum ProductPriority { Low = 0, Medium = 1, High = 2 }

public sealed class WishlistProduct
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Title { get; set; }
    public required string Category { get; set; }
    public string? Store { get; set; }
    public decimal Price { get; set; }
    public decimal? OriginalPrice { get; set; }
    public string? Shipping { get; set; }
    public string? PurchaseUrl { get; set; }
    public string? Description { get; set; }
    public string? PersonalNotes { get; set; }
    public ProductPriority Priority { get; set; } = ProductPriority.Medium;
    public ProductStatus Status { get; set; } = ProductStatus.Pending;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public ICollection<ProductImage> Images { get; set; } = new List<ProductImage>();
}

public sealed class ProductImage
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Url { get; set; }
    public int SortOrder { get; set; }
    public bool IsPrimary { get; set; }
    public Guid ProductId { get; set; }
    public WishlistProduct? Product { get; set; }
}