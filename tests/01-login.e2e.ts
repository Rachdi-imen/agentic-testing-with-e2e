import { test, expect, secrets } from 'e2e';

test('standard_user can sign in', async ({ app, agent, screen }) => {
  await app.open('/');

  // L'agent réalise l'action
  await agent.act('sign in with username {username} and password {password}', {
    params: { username: 'standard_user', password: secrets.get('saucePassword') },
  });

  // Vérification exacte, sans IA
  await expect(screen.getByTestId('title')).toHaveText('Products');
});