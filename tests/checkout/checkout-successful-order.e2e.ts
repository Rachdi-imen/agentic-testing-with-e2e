import { test, expect, secrets } from 'e2e';

test('standard user can place an order', async ({ app, agent, screen }) => {
  await app.open('/');

  // 1. Login
  await agent.act('log in with username {username} and password {password}', {
    params: { username: 'standard_user', password: secrets.get('saucePassword') },
  });
  await expect(screen.getByTestId('title')).toHaveText('Products');

  // 2. Sort by price
  await agent.act('sort products by price, low to high');
  await expect(screen.getByTestId('inventory-item-price').first()).toHaveText('$7.99');

  // 3. Add 2 products
  await agent.act('add the 2 cheapest products to the cart');
  await expect(screen.getByTestId('shopping-cart-badge')).toHaveText('2');
});