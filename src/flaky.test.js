// Intentionally flaky: fails about half the time because of random timing.
test('flaky: random pass or fail', () => {
  // Intentionally flaky: fails about 50% of the time on the same code
  const value = Math.random();
  console.log(`Random value: ${value} (passes if > 0.5)`);
  expect(value).toBeGreaterThan(0.5);
});