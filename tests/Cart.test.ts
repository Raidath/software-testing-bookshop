
import { describe, it, expect } from 'vitest';
import { Cart } from '../src/Cart';
import { Book } from '../src/Book';
import { Customer } from '../src/Customer';

describe('Cart', () => {
  it('should add a book to the cart', () => {
    const customer = new Customer('anna@gmail.com');
    const cart = new Cart(customer);

    const book = new Book(
      'ISBN001',
      'Clean Code',
      'Robert Martin',
      2000
    );

    cart.add(book);

    expect(cart.getItems()).toHaveLength(1);
  });
  it('should increase quantity when adding the same book', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book = new Book(
    'ISBN001',
    'Clean Code',
    'Robert Martin',
    2000
  );

  cart.add(book);
  cart.add(book, 2);

  expect(cart.getItems()).toHaveLength(1);
  expect(cart.getItems()[0].quantity).toBe(3);
  
});

it('should reject a quantity of zero', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book = new Book(
    'ISBN001',
    'Clean Code',
    'Robert Martin',
    2000
  );

  expect(() => cart.add(book, 0)).toThrow(
    'Quantity must be a positive integer'
  );
});
it('should reject a negative quantity', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book = new Book(
    'ISBN001',
    'Clean Code',
    'Robert Martin',
    2000
  );

  expect(() => cart.add(book, -1)).toThrow(
    'Quantity must be a positive integer'
  );
});

it('should reject a decimal quantity', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book = new Book(
    'ISBN001',
    'Clean Code',
    'Robert Martin',
    2000
  );

  expect(() => cart.add(book, 1.5)).toThrow(
    'Quantity must be a positive integer'
  );
});
it('should add two different books to the cart', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book1 = new Book(
    'ISBN001',
    'Clean Code',
    'Robert Martin',
    2000
  );

  const book2 = new Book(
    'ISBN002',
    'The Pragmatic Programmer',
    'Anaa Queen',
    2500
  );

  cart.add(book1);
  cart.add(book2);

  expect(cart.getItems()).toHaveLength(2);
});

it('should remove a book from the cart', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book1 = new Book(
    'ISBN001',
    'Clean Code',
    'Robert Martin',
    2000
  );

  const book2 = new Book(
    'ISBN002',
    'The Pragmatic Programmer',
    'Andrew Hunt',
    2500
  );

  cart.add(book1);
  cart.add(book2);

  cart.remove('ISBN001');

  expect(cart.getItems()).toHaveLength(1);
  expect(cart.getItems()[0].book.isbn).toBe('ISBN002');
});

it('should count the total quantity of books', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book1 = new Book('ISBN001', 'Clean Code', 'Robert Martin', 2000);
  const book2 = new Book('ISBN002', 'The Pragmatic Programmer', 'Andrew Hunt', 2500);

  cart.add(book1, 2);
  cart.add(book2, 4);

  console.log('Nombre total de livres :', cart.itemCount());

  expect(cart.itemCount()).toBe(6);
});

it('should calculate the total price of the cart', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book1 = new Book('ISBN001', 'Clean Code', 'Robert Martin', 2000);
  const book2 = new Book('ISBN002', 'The Pragmatic Programmer', 'Andrew Hunt', 1500);

  cart.add(book1, 2);
  cart.add(book2, 3);

  expect(cart.total()).toBe(8500);
});
it('should clear the cart', () => {
  const customer = new Customer('anna@gmail.com');
  const cart = new Cart(customer);

  const book1 = new Book('ISBN001', 'Clean Code', 'Robert Martin', 2000);
  const book2 = new Book('ISBN002', 'The Pragmatic Programmer', 'Andrew Hunt', 1500);

  cart.add(book1, 2);
  cart.add(book2, 3);

  cart.clear();

  expect(cart.getItems()).toHaveLength(0);
  expect(cart.itemCount()).toBe(0);
  expect(cart.total()).toBe(0);
});

});
