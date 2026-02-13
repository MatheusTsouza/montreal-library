01: namespace Library.Domain.Entities;
02:
03: public class Book
04: {
05:     public Guid Id { get; set; } = Guid.NewGuid();
06:     public string Title { get; set; } = string.Empty;
07:
08:     public Guid AuthorId { get; set; }
09:     public Author? Author { get; set; }
10:
11:     public Guid GenreId { get; set; }
12:     public Genre? Genre { get; set; }
13: }
