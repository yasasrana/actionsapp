import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Page from "../app/page";

describe("Home Page", () => {
  it("renders heading", () => {
    render(<Page />);
    expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  });
});

