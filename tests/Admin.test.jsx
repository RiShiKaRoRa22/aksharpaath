/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import AdminPage from "../app/admin/page.jsx";

// ✅ Mock subcomponents (to keep test fast and focused)
jest.mock("../app/components/Header.jsx", () => () => <div data-testid="header">Header</div>);
jest.mock("../app/components/StudentActivityTrend.jsx", () => () => <div data-testid="activity">Activity Trend</div>);
jest.mock("../app/components/MostPracticedSubjects.jsx", () => () => <div data-testid="subjects">Subjects</div>);
jest.mock("../app/components/QuickActions.jsx", () => () => <div data-testid="actions">Quick Actions</div>);
jest.mock("../app/components/TopPerformingStudents.jsx", () => () => <div data-testid="top">Top Students</div>);

// ✅ Mock fetch globally
global.fetch = jest.fn();

// Sample mock data
const mockStudents = [
  {
    StudentId: "S1",
    Date: new Date().toISOString().split("T")[0], // today
    Duration: "1 hr 20 min",
    StartTime: "09:00 AM",
  },
  {
    StudentId: "S2",
    Date: new Date().toISOString().split("T")[0],
    Duration: "45 min",
    StartTime: "10:00 AM",
  },
];

const mockProgress = [
  { StudentId: "S1", ContentType: "quiz", Score: 90 },
  { StudentId: "S1", ContentType: "note" },
  { StudentId: "S2", ContentType: "quiz", Score: 85 },
];

describe("AdminPage Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // First fetch → returns students
    // Second (and further) fetches → return progress
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockStudents),
      })
      .mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockProgress),
      });
  });

  test("renders Header and subcomponents", async () => {
    render(<AdminPage />);
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("activity")).toBeInTheDocument();
    expect(screen.getByTestId("subjects")).toBeInTheDocument();
    expect(screen.getByTestId("actions")).toBeInTheDocument();
    expect(screen.getByTestId("top")).toBeInTheDocument();
  });

  test("fetches student data on load", async () => {
    render(<AdminPage />);
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/student");
    });
  });

  test("renders total active students count correctly", async () => {
    render(<AdminPage />);
    await waitFor(() => {
      // Since both students are active today
      expect(screen.getByText("2")).toBeInTheDocument();
    });
  });

  test("calculates and displays average time spent", async () => {
    render(<AdminPage />);
    await waitFor(() => {
      // 1 hr 20 min (80) + 45 = 125 min total
      // average = 125 / 2 = 62.5 min ≈ "1 hr 3 min"
      expect(screen.getByText(/1 hr 3 min/i)).toBeInTheDocument();
    });
  });

  test("fetches progress for each student", async () => {
    render(<AdminPage />);
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/student/S1/progress");
      expect(global.fetch).toHaveBeenCalledWith("/api/student/S2/progress");
    });
  });

  test("renders total quizzes and notes completed", async () => {
    render(<AdminPage />);
    await waitFor(() => {
      const quizzesCount = screen.getByTestId("quizzes-count");
      const notesCount = screen.getByTestId("notes-count");
      
      expect(quizzesCount).toHaveTextContent("2");
      expect(screen.getByTestId("quizzes-label")).toHaveTextContent("Total Quizzes Completed Today");
      
      expect(notesCount).toHaveTextContent("1");
      expect(screen.getByTestId("notes-label")).toHaveTextContent("Total Notes Completed Today");
    });
  });
});
