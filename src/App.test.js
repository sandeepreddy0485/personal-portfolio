import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("renders portfolio", () => {
  render(<App />);
  expect(screen.getByText(/What I Do/i)).toBeInTheDocument();
});

test("primary navigation links point to rendered sections", () => {
  render(<App />);

  const sectionLinks = screen.getAllByRole("link").filter((link) => (
    link.getAttribute("href")?.startsWith("#")
  ));

  expect(sectionLinks.length).toBeGreaterThan(0);
  sectionLinks.forEach((link) => {
    const sectionId = link.getAttribute("href").slice(1);
    expect(document.getElementById(sectionId)).toBeInTheDocument();
  });
});

test("mobile navigation closes after choosing a section", () => {
  render(<App />);

  const toggle = screen.getByRole("button", { name: "Open navigation" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");

  fireEvent.click(within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", { name: "About" }));
  expect(screen.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
});

test("ongoing project status and confirmed project links are displayed correctly", () => {
  render(<App />);

  const edgeShield = screen.getByRole("heading", { name: "EdgeShield AI" }).closest("article");
  expect(within(edgeShield).getByText(/Ongoing/)).toBeInTheDocument();

  const civicFix = screen.getByRole("heading", { name: "CivicFix AI" }).closest("article");
  expect(within(civicFix).getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/sandeepreddy0485/CivicFix-AI"
  );
  expect(within(civicFix).getByRole("link", { name: "Live Demo" })).toHaveAttribute(
    "href",
    "https://civic-fix-ai-dun.vercel.app/"
  );

  expect(screen.getByRole("heading", { name: "DevGuard – Distributed API Security Gateway" })).toBeInTheDocument();
});

test("renders the AI rainfall and drought project", () => {
  render(<App />);

  const project = screen.getByRole("heading", { name: "AI-Based Rainfall Prediction and Drought" }).closest("article");
  expect(within(project).getByText(/drought-risk analysis/i)).toBeInTheDocument();
  expect(within(project).getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/sandeepreddy0485/rainfall-ai-project"
  );
});