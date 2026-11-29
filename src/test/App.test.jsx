import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App.jsx";

describe("interactive portfolio world", () => {
  it("shows resume-backed profile highlights and moves between zones", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /intelligent things/ })).toBeInTheDocument();
    expect(screen.getByText("years building software")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Go to Career" }));

    expect(screen.getByRole("heading", { name: "Lead Software Engineer" })).toBeInTheDocument();
    expect(screen.getByText("7K+")).toBeInTheDocument();
  });

  it("opens a project detail modal with a real source link and closes on Escape", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Go to Projects" }));
    fireEvent.click(screen.getByRole("button", { name: "Open Examenia details" }));

    expect(screen.getByRole("dialog", { name: "Examenia" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View source" })).toHaveAttribute(
      "href",
      "https://github.com/rajeabhilash/Examenia",
    );

    fireEvent.keyDown(window, { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("navigates horizontally with the keyboard and respects the last zone", () => {
    render(<App />);

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("heading", { name: /Built in the real world/ })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("heading", { name: /Choose your next portal/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Go to Impact" }));
    fireEvent.click(screen.getByRole("button", { name: "Next zone" }));

    expect(screen.getByRole("heading", { name: /More than the code/ })).toBeInTheDocument();
  });

  it("maps scroll-wheel input to horizontal world navigation", () => {
    render(<App />);

    fireEvent.wheel(screen.getByRole("main"), { deltaY: 120 });

    expect(screen.getByRole("button", { name: "Go to Career" })).toHaveAttribute(
      "aria-current",
      "step",
    );
  });
});
