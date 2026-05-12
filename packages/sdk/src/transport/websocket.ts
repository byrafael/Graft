interface PendingRequest {
  resolve: (value: unknown) => void;
  reject: (reason: Error) => void;
}

export class WebSocketTransport {
  private ws: WebSocket | null = null;
  private pendingRequests = new Map<string, PendingRequest>();
  private messageId = 0;

  constructor(
    private baseUrl: string,
    private apiKey?: string,
  ) {}

  async connect(): Promise<void> {
    const wsUrl = this.baseUrl.replace(/^http/, 'ws');
    const url = new URL('/ws', wsUrl);
    if (this.apiKey) {
      url.searchParams.set('api_key', this.apiKey);
    }

    this.ws = new WebSocket(url.toString());

    return new Promise((resolve, reject) => {
      if (!this.ws) return reject(new Error('WebSocket not initialized'));
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(new Error(`WebSocket error: ${err}`));
      this.ws.onmessage = (event) => this.handleMessage(event.data);
    });
  }

  async disconnect(): Promise<void> {
    if (!this.ws) return;
    this.ws.close();
    this.ws = null;
    this.pendingRequests.clear();
  }

  async request<T = unknown>(method: string, params: Record<string, unknown>): Promise<T> {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error('WebSocket not connected');
    }

    const id = String(++this.messageId);
    const message = JSON.stringify({ id, method, params });

    return new Promise<T>((resolve, reject) => {
      this.pendingRequests.set(id, { resolve: resolve as (value: unknown) => void, reject });
      this.ws?.send(message);

      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          reject(new Error(`Request ${method} timed out`));
        }
      }, 30000);
    });
  }

  private handleMessage(data: string): void {
    try {
      const message = JSON.parse(data);
      if (!message.id || !this.pendingRequests.has(message.id)) return;

      const request = this.pendingRequests.get(message.id)!;
      this.pendingRequests.delete(message.id);

      if (message.error) {
        request.reject(new Error(message.error.message || 'Unknown error'));
      } else {
        request.resolve(message.result);
      }
    } catch {
      // Ignore malformed messages
    }
  }
}
