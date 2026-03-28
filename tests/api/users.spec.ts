import { test, expect } from '../../fixtures/base-fixtures';
import { ApiEndpoints, generate } from '../../utils/test-data';
import { assertApiSuccess, assertApiStatus, getResponseBody } from '../../utils/helpers';
import { allure } from 'allure-playwright';

interface User {
  id: number;
  name: string;
  email: string;
}

test.describe('Users API', () => {

  test('@smoke - GET /users returns a list', async ({ apiContext }) => {
    await allure.feature('Users API');
    await allure.story('List Users');

    const response = await apiContext.get(ApiEndpoints.users.list);

    await assertApiSuccess(response);
    const users = await getResponseBody<User[]>(response);
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
  });

  test('@regression - GET /users/:id returns correct user', async ({ apiContext }) => {
    await allure.feature('Users API');
    await allure.story('Get User');

    const response = await apiContext.get(ApiEndpoints.users.get(1));

    await assertApiSuccess(response);
    const user = await getResponseBody<User>(response);
    expect(user.id).toBe(1);
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
  });

  test('@regression - POST /users creates a new user', async ({ apiContext }) => {
    await allure.feature('Users API');
    await allure.story('Create User');

    const newUser = { name: 'Test User', email: generate.email() };
    const response = await apiContext.post(ApiEndpoints.users.create, { data: newUser });

    await assertApiStatus(response, 201);
    const created = await getResponseBody<User>(response);
    expect(created.email).toBe(newUser.email);
  });

  test('@regression - GET /users/:id with invalid id returns 404', async ({ apiContext }) => {
    await allure.feature('Users API');
    await allure.story('Error Handling');

    const response = await apiContext.get(ApiEndpoints.users.get(999999));

    await assertApiStatus(response, 404);
  });

  test('@regression - DELETE /users/:id removes the user', async ({ apiContext }) => {
    await allure.feature('Users API');
    await allure.story('Delete User');

    // Create a user to delete
    const createResponse = await apiContext.post(ApiEndpoints.users.create, {
      data: { name: 'To Delete', email: generate.email() },
    });
    const created = await getResponseBody<User>(createResponse);

    // Delete it
    const deleteResponse = await apiContext.delete(ApiEndpoints.users.delete(created.id));
    await assertApiStatus(deleteResponse, 204);

    // Verify it's gone
    const getResponse = await apiContext.get(ApiEndpoints.users.get(created.id));
    await assertApiStatus(getResponse, 404);
  });

});
