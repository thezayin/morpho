export type ContactStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface ContactState {
  status: ContactStatus;
  name: string;
  email: string;
  message: string;
  errorMessage: string | null;
}

export const initialContactState: ContactState = {
  status: 'idle',
  name: '',
  email: '',
  message: '',
  errorMessage: null,
};

export type ContactIntent =
  | { type: 'SET_NAME'; payload: string }
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'SET_MESSAGE'; payload: string }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR'; payload: string }
  | { type: 'RESET' };