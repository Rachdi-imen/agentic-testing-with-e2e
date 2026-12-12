import { test, expect, secrets } from 'e2e';

test('locked user cannot log in', async ({ app, agent, screen }) => {
  await app.open('/');

  await agent.act('log in with username {username} and password {password}', {
    params: { username: 'locked_out_user', password: secrets.get('saucePassword') },
  });

  await expect(screen.getByTestId('error')).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.',
  );
});