import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import QuickActions from "../app/components/QuickActions.jsx";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Mock Firebase storage and firestore functions
jest.mock("firebase/storage", () => ({
  ref: jest.fn(() => "mockedStorageRef"),
  uploadBytes: jest.fn(() => Promise.resolve()),
  getDownloadURL: jest.fn(() => Promise.resolve("https://mocked.url/test.pdf")),
  getStorage: jest.fn()
}));

jest.mock("firebase/firestore", () => ({
  collection: jest.fn(() => "mockedCollection"),
  addDoc: jest.fn(() => Promise.resolve({ id: "mockedDocId" }))
}));

// Mock the firebase.js module
jest.mock("../lib/firebase.js", () => ({
  db: {},
  storage: {},
}));

// Mock window.alert
window.alert = jest.fn();

describe("QuickActions Component", () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it("opens and handles upload notes modal", async () => {
    render(<QuickActions />);

    // Click "Upload Notes" button to open modal
    const uploadBtn = screen.getByText(/upload notes/i);
    fireEvent.click(uploadBtn);

    // Verify modal is open
    expect(screen.getByText(/upload notes/i)).toBeInTheDocument();

    // Get file input using the test ID we added
    const fileInput = screen.getByTestId("file-upload-input");
    expect(fileInput).toBeInTheDocument();

    // Create and upload a test file
    const testFile = new File(["test content"], "test.pdf", { type: "application/pdf" });
    fireEvent.change(fileInput, { target: { files: [testFile] } });

    // Click upload button
    const uploadButton = screen.getByText("Upload");
    fireEvent.click(uploadButton);

    // Verify the upload process
    await waitFor(() => {
      expect(ref).toHaveBeenCalled();
      expect(uploadBytes).toHaveBeenCalled();
      expect(getDownloadURL).toHaveBeenCalled();
      expect(addDoc).toHaveBeenCalled();
      expect(window.alert).toHaveBeenCalledWith("📚 Note uploaded successfully!");
    });
  });
});
