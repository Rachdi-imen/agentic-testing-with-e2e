import { test, expect, secrets } from 'e2e';

test('problem user sees a different image for each product', async ({ app, agent, screen }) => {
  await app.open('/');

  await agent.act('log in with username {username} and password {password}', {
    params: { username: 'problem_user', password: secrets.get('saucePassword') },
  });
  await expect(screen.getByTestId('title')).toHaveText('Products');

  // The AI looks at the screenshot
  await agent.assert('each product has a different picture', { vision: true });
});