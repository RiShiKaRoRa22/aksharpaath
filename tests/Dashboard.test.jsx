/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import Dashboard from "../app/dashboard/page.jsx";
import { useRouter } from "next/navigation";

// ✅ Mock Next.js router
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

// ✅ Mock child components
jest.mock("../app/components/Header.jsx", () => () => (
  <div data-testid="header">Header</div>
));

jest.mock("../app/components/FlashcardsList.jsx", () => () => (
  <div data-testid="flashcards">Flashcards List</div>
));

// ✅ Mock fetch globally
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([{ contentType: "quiz", score: 80 }]),
  })
);

describe("Dashboard Component", () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    useRouter.mockReturnValue({ push: mockPush });
    jest.clearAllMocks();
  });

  test("renders Header and FlashcardsList", async () => {
    render(<Dashboard studentId="123" />);
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("flashcards")).toBeInTheDocument();
  });

  test("fetches student progress correctly", async () => {
    render(<Dashboard studentId="123" />);
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/student/123/progress");
    });
  });

  test("navigates to /quiz when Quiz button is clicked", async () => {
    render(<Dashboard studentId="123" />);
    const quizButton = screen.getByText("Quiz");
    fireEvent.click(quizButton);
    expect(mockPush).toHaveBeenCalledWith("/quiz");
  });

  test("navigates to /notes when Notes button is clicked", async () => {
    render(<Dashboard studentId="123" />);
    const notesButton = screen.getByText("Notes");
    fireEvent.click(notesButton);
    expect(mockPush).toHaveBeenCalledWith("/notes");
  });
});
