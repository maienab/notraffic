import { render, screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PolygonList from "./PolygonList";
import { deletePolygon } from "../../services/polygonService";
import { sleep } from "../../utils/delay";
import { loadPolygons } from "../../utils/polygonUtils";

jest.mock("../../services/polygonService", () => ({
  deletePolygon: jest.fn(),
}));
jest.mock("../../utils/delay", () => ({
  sleep: jest.fn(() => Promise.resolve()),
}));
jest.mock("../../utils/polygonUtils", () => ({
  loadPolygons: jest.fn(),
}));

const makeLoadingRef = () => ({
  current: {
    continuousStart: jest.fn(),
    complete: jest.fn(),
  },
});

const renderComponent = (props = {}) => {
  const defaultProps = {
    allPoints: [],
    setAllPoints: jest.fn(),
    setError: jest.fn(),
    loadingBarRef: makeLoadingRef(),
  };
  const utils = render(<PolygonList {...defaultProps} {...props} />);
  return { ...utils, props: { ...defaultProps, ...props } };
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(window, "confirm").mockReturnValue(true);
  jest.spyOn(window, "alert").mockImplementation(() => {});
});

// ---- Tests ----
describe("PolygonList", () => {
  test("shows empty state when no polygons", () => {
    renderComponent({ allPoints: [] });
    expect(screen.getByText(/No polygons available/i)).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  test("renders table with rows and formatted points", () => {
    const allPoints = [
      {
        id: 1,
        name: "P1",
        points: [
          [1, 2],
          [3, 4],
        ],
      },
      {
        id: 2,
        name: "P2",
        points: [
          [-10.5, 0],
          [7, 8.25],
        ],
      },
    ];
    renderComponent({ allPoints });

    const table = screen.getByRole("table", { name: "" });
    const rows = within(table).getAllByRole("row");
    expect(rows).toHaveLength(3); // header + 2 data rows

    const r1 = rows[1];
    expect(within(r1).getByText("1")).toBeInTheDocument();
    expect(within(r1).getByText("P1")).toBeInTheDocument();
    expect(within(r1).getByText("(1, 2), (3, 4)")).toBeInTheDocument();

    const r2 = rows[2];
    expect(within(r2).getByText("2")).toBeInTheDocument();
    expect(within(r2).getByText("P2")).toBeInTheDocument();
    expect(within(r2).getByText("(-10.5, 0), (7, 8.25)")).toBeInTheDocument();

    // Delete buttons exist
    expect(
      within(r1).getByRole("button", { name: /delete/i })
    ).toBeInTheDocument();
    expect(
      within(r2).getByRole("button", { name: /delete/i })
    ).toBeInTheDocument();
  });

  test("deletes a polygon successfully and reloads list", async () => {
    deletePolygon.mockResolvedValue(true);

    const allPoints = [{ id: 1, name: "P1", points: [[1, 2]] }];
    const { props } = renderComponent({ allPoints });

    await userEvent.click(screen.getByRole("button", { name: /delete/i }));

    expect(window.confirm).toHaveBeenCalledWith(
      "Are you sure you want to delete this polygon?"
    );
    expect(props.loadingBarRef.current.continuousStart).toHaveBeenCalled();
    expect(sleep).toHaveBeenCalled();

    await waitFor(() => expect(deletePolygon).toHaveBeenCalledWith(1));
    await waitFor(() =>
      expect(window.alert).toHaveBeenCalledWith(
        "Polygon 1 deleted successfully."
      )
    );
    expect(loadPolygons).toHaveBeenCalledWith(
      props.setAllPoints,
      props.setError,
      props.loadingBarRef
    );
    expect(props.loadingBarRef.current.complete).toHaveBeenCalled();
  });

  test("does nothing if user cancels confirm", async () => {
    window.confirm.mockReturnValueOnce(false);

    const allPoints = [{ id: 1, name: "P1", points: [[1, 2]] }];
    const { props } = renderComponent({ allPoints });

    await userEvent.click(screen.getByRole("button", { name: /delete/i }));

    expect(deletePolygon).not.toHaveBeenCalled();
    expect(loadPolygons).not.toHaveBeenCalled();
    expect(props.loadingBarRef.current.continuousStart).not.toHaveBeenCalled();
    expect(props.loadingBarRef.current.complete).not.toHaveBeenCalled();
    expect(window.alert).not.toHaveBeenCalled();
  });

  test("shows failure alert when API returns false", async () => {
    deletePolygon.mockResolvedValue(false);

    const allPoints = [{ id: 1, name: "P1", points: [[1, 2]] }];
    const { props } = renderComponent({ allPoints });

    await userEvent.click(screen.getByRole("button", { name: /delete/i }));

    await waitFor(() => expect(deletePolygon).toHaveBeenCalledWith(1));
    expect(window.alert).toHaveBeenCalledWith("Failed to delete polygon.");
    expect(props.loadingBarRef.current.complete).toHaveBeenCalled();
    expect(loadPolygons).not.toHaveBeenCalled();
  });

  test("shows error alert when delete throws", async () => {
    deletePolygon.mockRejectedValue(new Error("nope"));

    const allPoints = [{ id: 1, name: "P1", points: [[1, 2]] }];
    const { props } = renderComponent({ allPoints });

    await userEvent.click(screen.getByRole("button", { name: /delete/i }));

    await waitFor(() =>
      expect(window.alert).toHaveBeenCalledWith("Delete failed: nope")
    );
    expect(props.loadingBarRef.current.complete).toHaveBeenCalled();
    expect(loadPolygons).not.toHaveBeenCalled();
  });

  test("gracefully ignores undefined id (defensive)", async () => {
    const allPoints = [{ id: undefined, name: "P?", points: [[0, 0]] }];
    const { props } = renderComponent({ allPoints });

    await userEvent.click(screen.getByRole("button", { name: /delete/i }));

    expect(window.confirm).not.toHaveBeenCalled();
    expect(deletePolygon).not.toHaveBeenCalled();
    expect(props.loadingBarRef.current.continuousStart).not.toHaveBeenCalled();
    expect(props.loadingBarRef.current.complete).not.toHaveBeenCalled();
    expect(window.alert).not.toHaveBeenCalled();
  });
});
