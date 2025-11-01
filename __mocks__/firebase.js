// __mocks__/firebase.js

export const initializeApp = jest.fn(() => ({}));

export const getFirestore = jest.fn(() => ({
  type: "mocked Firestore",
}));

export const getStorage = jest.fn(() => ({
  type: "mocked Storage",
}));

export const getAuth = jest.fn(() => ({
  type: "mocked Auth",
}));

// --- Firestore functions ---
export const collection = jest.fn((db, name) => ({
  _mockCollection: name,
}));

export const addDoc = jest.fn(async (colRef, data) => ({
  id: "mockedDocId",
  ...data,
}));

export const getDownloadURL = jest.fn(async (ref) => "https://mocked-url.com/file.pdf");
export const ref = jest.fn((storage, path) => ({ _mockRef: path }));
export const uploadBytes = jest.fn(async () => true);

