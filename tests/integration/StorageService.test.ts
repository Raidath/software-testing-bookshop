import { describe, it, expect } from 'vitest';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Book } from '../../src/Book';
import { Cart } from '../../src/Cart';
import { Customer } from '../../src/Customer';
import { StorageService } from '../../src/StorageService';

 
describe('StorageService', () => {
  it('should save and load a cart', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bookshop-'));
    const storage = new StorageService('./data');

    try {
      // Création du client
      const customer = new Customer('alice@gmail.com');

      // Création du panier
      const cart = new Cart(customer);

      // Création du livre avec les informations de Book.test.ts
      const book = new Book(
        '123456789',
        'Les Misérables',
        'Victor Hugo',
        15
      );

      // Ajout de deux exemplaires
      cart.add(book, 2);

      // Sauvegarde du panier
      await storage.saveCart(cart);
      console.log('Dossier de sauvegarde :', directory);

      // Récupération du panier enregistré
      const loadedCart = await storage.loadCart('alice@gmail.com');

      // Vérifications
      expect(loadedCart).not.toBeNull();
      expect(loadedCart?.customer.email).toBe('alice@gmail.com');

      expect(loadedCart?.getItems()).toHaveLength(1);
      expect(loadedCart?.getItems()[0]?.book.isbn).toBe('123456789');
      expect(loadedCart?.getItems()[0]?.book.title).toBe('Les Misérables');
      expect(loadedCart?.getItems()[0]?.book.author).toBe('Victor Hugo');
      expect(loadedCart?.getItems()[0]?.book.price).toBe(15);
      expect(loadedCart?.getItems()[0]?.quantity).toBe(2);

    } finally  {
  console.log('Dossier à ouvrir :', directory);
  // On ne supprime pas le dossier pour le moment
}


  });
  it('should return null when the cart does not exist', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'bookshop-'));
  const storage = new StorageService(directory);

  try {
    const loadedCart = await storage.loadCart('alice@gmail.com');

    expect(loadedCart).toBeNull();
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
});
