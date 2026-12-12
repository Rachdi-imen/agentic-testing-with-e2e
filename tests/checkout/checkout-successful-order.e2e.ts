import { test, expect, secrets } from 'e2e';
import { z } from 'zod';

test('standard user can place an order', async ({ app, agent, screen }) => {
  await app.open('/');

  // Step 1: Log in
  await agent.act('log in with username {username} and password {password}', {
    params: { username: 'standard_user', password: secrets.get('saucePassword') },
  });
  await expect(screen.getByTestId('title')).toHaveText('Products');

  // Step 2: Sort products
  await agent.act('sort products by price, high to low');
  await expect(screen.getByTestId('inventory-item-price').first()).toHaveText('$49.99');

  // Step 3: Add to cart
  await agent.act('add the first 2 products to the cart');
  await expect(screen.getByTestId('shopping-cart-badge')).toHaveText('2');

  // Step 4: Checkout
  await agent.act('open the cart and click Checkout');
  await expect(screen.getByTestId('title')).toHaveText('Checkout: Your Information');

  await agent.act('fill first name "Ahmed", last name "QA", zip code "2083" and click Continue');
  await expect(screen.getByTestId('title')).toHaveText('Checkout: Overview');

  // Step 5: Check the total price
  const orderTotal  = await agent.extract('the total price with tax', {
    schema: z.object({ totalAmount: z.string() }),
  });
  console.log('Total:', orderTotal .totalAmount);
  await expect(screen.getByTestId('total-label')).toHaveText('Total: $86.38');

  // Step 6: Finish the order
  await agent.act('click Finish');
  await agent.assert('the order is completed successfully');
  await expect(screen.getByText('Thank you for your order!')).toBeVisible();
});