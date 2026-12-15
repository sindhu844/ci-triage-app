// Intentionally flaky: fails about half the time because of random timing.
test('flaky: finishes within 50ms', async () => {
  const start = Date.now();
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 100));
  expect(Date.now() - start).toBeLessThan(50);
});