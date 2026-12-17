import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface MoodleException {
  exception: string;
  errorcode: string;
  message: string;
}

export class MoodleApiError extends Error {
  constructor(public readonly errorcode: string, message: string) {
    super(message);
    this.name = 'MoodleApiError';
  }
}

export class MoodleClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
    private readonly token: string
  ) {}

  async call<T>(wsfunction: string, params: Record<string, string | number | boolean> = {}): Promise<T> {
    const form = new URLSearchParams({
      wstoken: this.token,
      wsfunction,
      moodlewsrestformat: 'json'
    });
    for (const [key, value] of Object.entries(params)) form.set(key, String(value));

    const response: APIResponse = await this.request.post(
      `${this.baseUrl}/webservice/rest/server.php`,
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data: form.toString() }
    );

    if (!response.ok()) {
      throw new MoodleApiError(`HTTP_${response.status()}`, `Moodle HTTP error: ${response.status()}`);
    }

    const body: unknown = await response.json();
    if (isMoodleException(body)) {
      throw new MoodleApiError(body.errorcode, body.message);
    }
    return body as T;
  }
}

function isMoodleException(value: unknown): value is MoodleException {
  return typeof value === 'object' && value !== null &&
    'exception' in value && 'errorcode' in value && 'message' in value;
}
