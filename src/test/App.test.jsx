import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App.jsx";

describe("portfolio", () => {
  it("shows the featured projects with their public source repositories", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /^Examenia/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^BankMCP/ })).toBeInTheDocument();

    const sourceLinks = screen.getAllByRole("link", { name: /View source/ });
    expect(sourceLinks).toHaveLength(2);
    expect(sourceLinks[0]).toHaveAttribute("href", "https://github.com/rajeabhilash/Examenia");
    expect(sourceLinks[1]).toHaveAttribute("href", "https://github.com/rajeabhilash/BankMCP");
  });

  it("checks a sample answer in the Examenia preview", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /A retriever/ }));
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));

    expect(screen.getByText("Correct — context comes from retrieval.")).toBeInTheDocument();
  });

  it("shows a short answer when a visitor selects an engineering question", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /How do you think about RAG\?/ }));

    expect(screen.getByText(/Retrieval comes before generation/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /How do you think about RAG\?/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
