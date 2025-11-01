import React from "react";
import { render, screen } from "@testing-library/react";
import { AuthProvider, useAuth } from "../app/context/AuthProvider.js"; // ✅ adjust path if needed

// ✅ Helper component to consume Auth context
function AuthConsumer() {
  const { student } = useAuth();
  return (
    <div data-testid="student">
      {student ? student.name : "No student"}
    </div>
  );
}

test("provides student context to children", () => {
  render(
    <AuthProvider>
      <AuthConsumer />
    </AuthProvider>
  );

  const studentElement = screen.getByTestId("student");
  expect(studentElement).toBeInTheDocument();
});
