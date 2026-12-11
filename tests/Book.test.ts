import { describe, it, expect } from 'vitest';
import { Book } from '../src/Book';

describe('Book', () => {

  it('creates a valid book', () => {
    const book = new Book(
      '123456789',
      'Les Misérables',
      'Victor Hugo',
      15
    );

expect(book.isbn).toBe('123456789');
expect(book.title).toBe('Les Misérables');
expect(book.author).toBe('Victor Hugo');
expect(book.price).toBe(15);


  });

 it('rejects a book with an empty ISBN', () => {
    expect(() => {
      new Book('', 'Les Misérables', 'Victor Hugo', 15);
    }).toThrow('ISBN is required');
  });

   it('rejects a book with an empty title', () => {
    expect(() => {
      new Book('1234', '', 'Victor Hugo', 15);
    }).toThrow('Title is required');
  });

   it('rejects a book with a price of zero', () => {
    expect(() => {
      new Book('1234', 'Les miserables', 'Victor Hugo', -5);
    }).toThrow('Price must be greater than 0');
  });
  // tester juste la partie des livres
 // new Book('1234', 'Les miserables', 'Victor Hugo', 14);

 it('accepts a book with a positive price', () => {
  const book = new Book('1234', 'Les miserables', 'Victor Hugo', 0.01);

  expect(book.price).toBe(0.01);
});
});
