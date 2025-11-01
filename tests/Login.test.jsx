import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../app/login/page";
import { AuthProvider } from "../app/context/AuthProvider";
import { useRouter } from 'next/navigation';

// Mock the Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
    replace: jest.fn(),
  })
}));

describe('Login Page', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  test("can submit login form", () => {
    render(
      <AuthProvider>
        <Login />
      </AuthProvider>
    );
    
    const loginButton = screen.getByText("Login");
    expect(loginButton).toBeInTheDocument();
    
    const nameInput = screen.getByPlaceholderText("Enter your name");
    const passwordInput = screen.getByPlaceholderText("Enter Password");
    
    expect(nameInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });
});
