export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactRepository {
  submit(data: ContactFormData): Promise<void>;
}