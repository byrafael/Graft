import type { GraftConfig } from './types';

interface TokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

export class M2MTokenManager {
  private accessToken: string | null = null;
  private expiresAt: number = 0;

  constructor(private config: GraftConfig) {}

  async getAccessToken(): Promise<string> {
    // Return cached token if still valid (with 5 min buffer)
    if (this.accessToken && Date.now() < this.expiresAt - 300_000) {
      return this.accessToken;
    }

    const tokenUrl = new URL('/oauth2/token', this.config.workosDomain);

    const body = new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
    });

    const response = await fetch(tokenUrl.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`WorkOS token request failed (${response.status}): ${errorText}`);
    }

    const data = (await response.json()) as TokenResponse;
    this.accessToken = data.access_token;
    this.expiresAt = Date.now() + data.expires_in * 1000;

    return this.accessToken;
  }

  clearToken(): void {
    this.accessToken = null;
    this.expiresAt = 0;
  }
}
