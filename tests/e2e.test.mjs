import test, { before } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.API_URL || 'http://localhost:8080';

// Credenciales para un usuario ADMIN existente
const ADMIN_CREDENTIALS = {
  username: 'adminpawify',    
  password: 'adminpass123',
};

const randomSuffix = Math.floor(100000 + Math.random() * 900000);
let authToken = '';

before(async () => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ADMIN_CREDENTIALS),
  });

  assert.equal(res.status, 200, `Falló el login inicial (status ${res.status}). Revisa ruta /auth/login y credenciales.`);
  const data = await res.json();

  // Detecta el nombre del campo del token automáticamente
  authToken = data.token || data.accessToken || data.jwt;
  assert.ok(authToken, `No se encontró el token en la respuesta: ${JSON.stringify(data)}`);
});

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${authToken}`,
});

test('E2E-01 | HU21: Chatbot responde recomendaciones de productos', async () => {
  const res = await fetch(`${BASE_URL}/assistant/recommendations`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ message: 'Recomiéndame comida para perro cachorro' }),
  });

  assert.equal(res.status, 200, `Se esperaba 200 y llegó ${res.status}`);
  const data = await res.json();
  assert.ok(data, 'La respuesta del chatbot no debe estar vacía');
});

test('E2E-02 | HU21: Chatbot rechaza mensajes vacíos (@NotBlank)', async () => {
  const res = await fetch(`${BASE_URL}/assistant/recommendations`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ message: '' }),
  });

  assert.equal(res.status, 400, `Se esperaba 400 y llegó ${res.status}`);
});

test('E2E-03 | HU01: Creación exitosa de nuevo administrador', async () => {
  const payload = {
    username: `admin${randomSuffix}`,
    password: 'Password123!',
    first_name: 'Gerardo',
    last_name: 'Tester',
    dni_number: `70${randomSuffix}`,
  };

  const res = await fetch(`${BASE_URL}/auth/register/admin`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });

  const bodyText = await res.text();
  assert.equal(res.status, 201, `Se esperaba 201 y llegó ${res.status}. Respuesta: ${bodyText}`);
});

test('E2E-04 | HU01: Rechaza creación de admin con DNI inválido', async () => {
  const payload = {
    username: `badadmin${randomSuffix}`,
    password: 'Password123!',
    first_name: 'Test',
    last_name: 'Invalido',
    dni_number: '123',
  };

  const res = await fetch(`${BASE_URL}/auth/register/admin`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });

  assert.equal(res.status, 400, `Se esperaba 400 Bad Request y llegó ${res.status}`);
});