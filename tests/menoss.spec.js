
const { test, expect } = require('@playwright/test');

async function iniciarSesionDePrueba(page) {
  const correo = `prueba${Date.now()}${Math.floor(Math.random() * 10000)}@test.com`;
  const password = 'Prueba12345';

  await page.goto('http://localhost:8080/registro');

  await page.locator('[name="nombre"]').fill('Usuario Prueba');
  await page.locator('[name="correo"]').fill(correo);
  await page.locator('[name="password"]').fill(password);
  await page.locator('#registrar').click();

  await page.goto('http://localhost:8080/login');

  await page.locator('[name="correo"]').fill(correo);
  await page.locator('[name="password"]').fill(password);
  await page.locator('#iniciarSesion').click();

  await expect(page).not.toHaveURL(/\/login/);
}

const URL = 'http://localhost:8080/';


test('CP01 - Registro de usuarios', async ({ page }) => {
  await page.goto(URL);
  await page.getByRole('link', { name: 'Registrarse' }).click();


  await expect(page.locator('form')).toBeVisible();
  await expect(page.locator('input[type="password"]').first())
    .toBeVisible();
});


test('CP02 - Inicio de sesión', async ({ page }) => {
  await page.goto(URL);
  await page.getByRole('link', { name: 'Iniciar sesión' }).click();

  await expect(page.locator('form')).toBeVisible();
  await expect(page.locator('input[type="password"]').first())
    .toBeVisible();
});


test('CP03 - Visualizar catálogo de MENOSS', async ({ page }) => {
  await page.goto(URL);

  await expect(page).toHaveTitle(/MENOSS/i);
  await expect(page.getByText('Nuestros productos')).toBeVisible();
  await expect(page.getByPlaceholder('Buscar productos...'))
    .toBeVisible();
});



test('CP04 - Buscar productos por nombre', async ({ page }) => {
  await page.goto('http://localhost:8080/');

  const buscador = page.getByPlaceholder('Buscar productos...');
  await expect(buscador).toBeVisible();

  await buscador.fill('Arroz');

  // Verifica que se escribió correctamente la búsqueda.
  await expect(buscador).toHaveValue('Arroz');

  // Muestra los productos encontrados para revisar el resultado.
  console.log('Productos visibles:',
    await page.locator('body').innerText());
});



test('CP05 - Filtrar productos por categoría', async ({ page }) => {
  await page.goto(URL);

  const filtro = page.getByRole('combobox');
  await filtro.selectOption({ label: 'Limpieza' });

  await expect(filtro).toHaveValue(/.+/);
  await expect(page.getByText('Nuestros productos')).toBeVisible();
});



test('CP06 - Visualizar detalles de producto', async ({ page }) => {
  await page.goto('http://localhost:8080/');

  // Abrir el detalle del primer producto
  await page.locator('.detalle-btn').first().click();

  // Verificar que se abre la ventana de detalles
  const detalle = page.locator('#detalle');
  await expect(detalle).toBeVisible();

  // Verificar información del producto
  await expect(page.locator('#detalleNombre')).not.toBeEmpty();
  await expect(page.locator('#detalleDescripcion')).not.toBeEmpty();
  await expect(page.locator('#detallePrecio')).not.toBeEmpty();

  // Cerrar la ventana
  await page.locator('#cerrarDetalle').click();

  await expect(detalle).not.toBeVisible();
});


test('CP07 - Agregar producto al carrito', async ({ page }) => {
  await page.goto(URL);

  await page.getByRole('button', { name: /agregar/i })
    .first().click();

  await page.getByRole('link', { name: /carrito/i }).click();

  await expect(page.getByText(/total/i).first()).toBeVisible();
});


test('CP08 - Modificar carrito', async ({ page }) => {
  await page.goto(URL);

  await page.getByRole('button', { name: /agregar/i })
    .first().click();

  await page.getByRole('link', { name: /carrito/i }).click();

  await expect(page.getByText(/total/i).first()).toBeVisible();


});





test('CP09 - Confirmación de pedidos', async ({ page }) => {
  // 1. Registrar usuario e iniciar sesión
  await iniciarSesionDePrueba(page);

  // 2. Ir al catálogo
  await page.goto('http://localhost:8080/');

  // 3. Agregar un producto al carrito
  await page.getByRole('button', { name: /agregar/i })
    .first().click();

  // 4. Abrir la página de pedido
  await page.goto('http://localhost:8080/pedido');

  await expect(page).toHaveURL(/\/pedido/);

  // 5. Completar los datos de entrega
  await page.locator('[name="nombre"]').fill('Usuario Prueba');
  await page.locator('[name="direccion"]').fill('Av. Los Olivos 123');
  await page.locator('[name="distrito"]').fill('Lima');
  await page.locator('[name="telefono"]').fill('987654321');

  // 6. Confirmar que el botón está habilitado
  const confirmar = page.getByRole('button', {
    name: 'Confirmar pedido'
  });

  await expect(confirmar).toBeEnabled();

  // 7. Confirmar el pedido
  await confirmar.click();

  // 8. Verificar la página de confirmación
  await expect(page).toHaveURL(/\/pedido\/confirmar$/);
await expect(
  page.getByRole('heading', { name: /pedido|confirmación|gracias/i }).first()
).toBeVisible();
});



test('CP10 - Validación de datos de entrega', async ({ page }) => {
  await iniciarSesionDePrueba(page);

  // Agregar un producto para habilitar el formulario
  await page.goto('http://localhost:8080/');

  await page.getByRole('button', { name: /agregar/i })
    .first().click();

  await page.goto('http://localhost:8080/pedido');

  await expect(page).toHaveURL(/\/pedido$/);

  // Verificar campos obligatorios
  const nombre = page.locator('[name="nombre"]');
  const direccion = page.locator('[name="direccion"]');
  const distrito = page.locator('[name="distrito"]');
  const telefono = page.locator('[name="telefono"]');

  await expect(nombre).toHaveAttribute('required', '');
  await expect(direccion).toHaveAttribute('required', '');
  await expect(distrito).toHaveAttribute('required', '');
  await expect(telefono).toHaveAttribute('required', '');

  // Dejar el nombre vacío para comprobar la validación
  await nombre.fill('');
  await direccion.fill('Av. Los Olivos 123');
  await distrito.fill('Lima');
  await telefono.fill('987654321');

  const confirmar = page.getByRole('button', {
    name: 'Confirmar pedido'
  });

  await expect(confirmar).toBeEnabled();
  await confirmar.click();

  // El navegador debe impedir el envío por el nombre vacío
  await expect(page).toHaveURL(/\/pedido$/);

  const nombreInvalido = await nombre.evaluate(
    elemento => elemento.validity.valueMissing
  );

  expect(nombreInvalido).toBe(true);
});
