import "@testing-library/jest-dom";

const realError = console.error;
const realLog = console.log;

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((...args) => {
    const [msg] = args;
    if (typeof msg === "string" && msg.includes("Error during deletion:"))
      return;
    realError(...args);
  });

  jest.spyOn(console, "log").mockImplementation((...args) => {
    const [msg] = args;
    if (typeof msg === "string" && msg.includes("Saved successfully:")) return;
    realLog(...args);
  });
});

afterAll(() => {
  console.error.mockRestore?.();
  console.log.mockRestore?.();
});
