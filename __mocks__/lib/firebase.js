// Mock Firebase exports
export const db = {
  collection: jest.fn(),
};

export const storage = {
  ref: jest.fn(),
};

export const auth = {
  currentUser: null,
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
};