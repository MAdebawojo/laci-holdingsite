export interface EnquiryPayload {
  name: string;
  organisation?: string;
  position?: string;
  email: string;
  telephone?: string;
  enquiryNature: string;
  message: string;
  _honey?: string;
}

export interface SubmitEnquiryResult {
  success: boolean;
  message: string;
  details?: Array<{ field?: string; message: string }>;
}

export class EnquirySubmissionError extends Error {
  status?: number;
  details?: Array<{ field?: string; message: string }>;

  constructor(
    message: string,
    status?: number,
    details?: Array<{ field?: string; message: string }>
  ) {
    super(message);
    this.name = 'EnquirySubmissionError';
    this.status = status;
    this.details = details;
  }
}

/**
 * Service function to submit public enquiries to the Express.js + Resend backend.
 * Integrates with POST /api/enquiries.
 * Handles free-tier rate limits (429), validation errors (400), and upstream Resend issues (502).
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmitEnquiryResult> {
  // Silent drop for bot trap
  if (payload._honey) {
    return { success: true, message: 'Enquiry received.' };
  }

  // Construct clean payload matching the laci-api contract
  const sanitizedBody: Record<string, string> = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    enquiryNature: payload.enquiryNature,
    message: payload.message.trim(),
  };

  if (payload.organisation && payload.organisation.trim()) {
    sanitizedBody.organisation = payload.organisation.trim();
  }
  if (payload.position && payload.position.trim()) {
    sanitizedBody.position = payload.position.trim();
  }
  if (payload.telephone && payload.telephone.trim()) {
    sanitizedBody.telephone = payload.telephone.trim();
  }

  // Read endpoint from VITE_ENQUIRY_ENDPOINT, fallback to standard /api/enquiries
  const endpoint =
    import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiries';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(sanitizedBody),
    });

    const data = await response.json().catch(() => null);

    // 200 OK or 202 Accepted (acknowledgement deferred / quota limit on auto-reply)
    if (response.ok || response.status === 202) {
      return {
        success: true,
        message:
          data?.message ||
          'Thank you for contacting LACI. Your enquiry has been received and our team will be in touch shortly.',
      };
    }

    // 400 Bad Request: Validation error
    if (response.status === 400) {
      const detailsList = Array.isArray(data?.details) ? data.details : undefined;
      const errorMsg =
        data?.message ||
        (detailsList && detailsList.length > 0
          ? detailsList.map((d: { message: string }) => d.message).join(' ')
          : 'Please verify the information provided in the form.');
      throw new EnquirySubmissionError(errorMsg, 400, detailsList);
    }

    // 429 Too Many Requests: Rate limit or daily quota reached
    if (response.status === 429) {
      throw new EnquirySubmissionError(
        data?.message ||
          'Submission limit temporarily reached. Please wait a few moments before trying again, or email us directly at info@laciacademy.com.',
        429
      );
    }

    // 502 Bad Gateway / upstream Resend error
    if (response.status === 502) {
      throw new EnquirySubmissionError(
        data?.message ||
          'Our email gateway is temporarily undergoing maintenance. Please reach out directly to info@laciacademy.com.',
        502
      );
    }

    throw new EnquirySubmissionError(
      data?.message || `Enquiry submission could not be completed (status: ${response.status}).`,
      response.status
    );
  } catch (error: unknown) {
    if (error instanceof EnquirySubmissionError) {
      throw error;
    }

    // If backend server is unreachable in local development with no custom endpoint
    if (
      import.meta.env.DEV &&
      error instanceof TypeError &&
      error.message.includes('fetch')
    ) {
      console.warn(
        `[LACI DEV] Could not reach backend at ${endpoint}. Simulating dev submission. Ensure laci-api is running.`
      );
      await new Promise((resolve) => setTimeout(resolve, 850));
      return {
        success: true,
        message:
          'Thank you for contacting LACI. Your enquiry has been received (Simulated Dev Mode).',
      };
    }

    const message =
      error instanceof Error
        ? error.message
        : 'An unexpected network error occurred while submitting your enquiry. Please try again.';
    throw new EnquirySubmissionError(message);
  }
}
