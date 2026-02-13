01: namespace Library.Domain.Entities;
02:
03: public class Author
04: {
05:     public Guid Id { get; set; } = Guid.NewGuid();
06:     public string Name { get; set; } = string.Empty;
07:     public List<Book> Books { get; set; } = new();
08: }
