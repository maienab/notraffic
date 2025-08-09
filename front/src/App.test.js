import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./pages/Home/Home", () => () => <div>Home page</div>);

test("renders Home", () => {
  render(<App />);
  expect(screen.getByText(/home page/i)).toBeInTheDocument();
});
