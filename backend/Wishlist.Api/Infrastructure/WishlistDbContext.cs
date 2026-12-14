using Microsoft.EntityFrameworkCore;
using Wishlist.Api.Domain;

namespace Wishlist.Api.Infrastructure;

public sealed class WishlistDbContext(DbContextOptions<WishlistDbContext> options)
    : DbContext(options)
{
    public DbSet<WishlistProduct> Products => Set<WishlistProduct>();
    public DbSet<ProductImage> ProductImages => Set<ProductImage>();
    public DbSet<WishlistCollection> Collections => Set<WishlistCollection>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<WishlistProduct>(entity =>
        {
            entity.ToTable("Products");
            entity.HasKey(product => product.Id);
            entity.Property(product => product.Title).HasMaxLength(180).IsRequired();
            entity.Property(product => product.Category).HasMaxLength(80).IsRequired();
            entity.Property(product => product.Store).HasMaxLength(120);
            entity.Property(product => product.Price).HasPrecision(12, 2);
            entity.Property(product => product.OriginalPrice).HasPrecision(12, 2);
            entity.Property(product => product.PurchaseUrl).HasMaxLength(2048);
            entity.HasIndex(product => product.Category);
            entity.HasIndex(product => product.Status);
            entity.HasMany(product => product.Images).WithOne(image => image.Product)
                .HasForeignKey(image => image.ProductId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ProductImage>(entity =>
        {
            entity.ToTable("ProductImages");
            entity.HasKey(image => image.Id);
            entity.Property(image => image.Url).HasMaxLength(2048).IsRequired();
        });

        modelBuilder.Entity<WishlistCollection>(entity =>
        {
            entity.ToTable("Collections");
            entity.HasKey(collection => collection.Id);
            entity.Property(collection => collection.Name).HasMaxLength(120).IsRequired();
            entity.Property(collection => collection.ThemeKey).HasMaxLength(80);
            entity.HasIndex(collection => collection.IsPublic);
        });
    }
}