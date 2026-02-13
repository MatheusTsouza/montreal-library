namespace Library.Domain.Entities;

 public class Book
 {
    public Guid Id { get; set; } = Guid.NewGuid();
     public string Title { get; set; } = string.Empty;

     public Guid AuthorId { get; set; }
     public Author? Author { get; set; }

     public Guid GenreId { get; set; }
     public Genre? Genre { get; set; }
 }
