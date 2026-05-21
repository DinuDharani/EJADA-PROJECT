import { test, expect } from '@playwright/test';

const apiBaseUrl = 'https://simple-books-api.click';
const clientName = `Playwright Client ${Date.now()}`;
const clientEmail = `playwright-${Date.now()}@example.com`;

let accessToken: string;
let orderId: string;

const createClient = async (request) => {
  const response = await request.post(`${apiBaseUrl}/api-clients/`, {
    data: {
      clientName,
      clientEmail,
    },
  });

  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.accessToken).toBeTruthy();
  return body.accessToken as string;
};

const fetchBooks = async (request) => {
  const response = await request.get(`${apiBaseUrl}/books`);
  expect(response.ok()).toBeTruthy();
  const books = await response.json();
  expect(Array.isArray(books)).toBeTruthy();
  expect(books.length).toBeGreaterThan(0);
  return books;
};

test.describe('Simple Books API tests', () => {
  test.beforeAll(async ({ request }) => {
    accessToken = await createClient(request);
  });

  test('GET /books returns available book catalog', async ({ request }) => {
    const books = await fetchBooks(request);
    expect(books[0]).toHaveProperty('id');
    expect(books[0]).toHaveProperty('name');
  });

  test('POST, PATCH and DELETE order lifecycle with authorization', async ({ request }) => {
    const books = await fetchBooks(request);
    const bookId = books[0].id;

    const createOrder = await request.post(`${apiBaseUrl}/orders`, {
      data: {
        bookId,
        customerName: 'Playwright API User',
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    expect(createOrder.ok()).toBeTruthy();
    const orderBody = await createOrder.json();
    expect(orderBody.orderId).toBeTruthy();
    orderId = orderBody.orderId;

    const fetchOrder = await request.get(`${apiBaseUrl}/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    expect(fetchOrder.ok()).toBeTruthy();
    const orderDetails = await fetchOrder.json();
    expect(orderDetails.customerName).toBe('Playwright API User');

    const patchOrder = await request.patch(`${apiBaseUrl}/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      data: {
        customerName: 'Playwright API Updated',
      },
    });
    expect(patchOrder.ok()).toBeTruthy();

    const updatedOrder = await request.get(`${apiBaseUrl}/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    expect(updatedOrder.ok()).toBeTruthy();
    const updatedBody = await updatedOrder.json();
    expect(updatedBody.customerName).toBe('Playwright API Updated');

    const deleteOrder = await request.delete(`${apiBaseUrl}/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    expect([200, 204]).toContain(deleteOrder.status());
  });
});
