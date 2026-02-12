interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  message: string;
  timestamp: string;
}

const STORAGE_KEY = 'rbs-asia-contact-submissions';

export function saveContactSubmission(data: Omit<ContactSubmission, 'timestamp'>): void {
  try {
    const submissions = getContactSubmissions();
    const newSubmission: ContactSubmission = {
      ...data,
      timestamp: new Date().toISOString(),
    };
    submissions.push(newSubmission);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  } catch (error) {
    console.error('Failed to save contact submission:', error);
  }
}

export function getContactSubmissions(): ContactSubmission[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to retrieve contact submissions:', error);
    return [];
  }
}

export function clearContactSubmissions(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear contact submissions:', error);
  }
}
