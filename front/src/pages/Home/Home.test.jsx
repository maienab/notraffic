import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "./Home";

jest.mock("../../components/PolygonCanvas/PolygonCanvas", () => {
  return ({ sides, radius }) => (
    <div data-testid="polygon-canvas" data-sides={sides} data-radius={radius} />
  );
});

describe("<Home />", () => {
  it("renders the title and assignment text", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: /notraffic/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Fullstack Developer Assignment MAIEN :-\)/i)
    ).toBeInTheDocument();
  });

  it("renders PolygonCanvas with the correct props", () => {
    render(<Home />);
    const canvas = screen.getByTestId("polygon-canvas");
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute("data-sides", "6");
    expect(canvas).toHaveAttribute("data-radius", "80");
  });

  it("applies layout classes from Home.css", () => {
    render(<Home />);
    expect(screen.getByTestId("home-container")).toHaveClass("home-container");
    expect(screen.getByTestId("home-content")).toHaveClass("home-content");
  });
});
