import { StreamChat } from "stream-chat";
import { useDataStore } from "../store/useData.store";
import api from "../api/axiosInstance";

class StreamService {
  private static instance: StreamService;
  private client: StreamChat;
  private connectionPromise: Promise<void> | null = null;
  private tokenFetchPromise: Promise<string | null> | null = null;
  private isConnected = false;
  private currentUserId: string | null = null;
  private lastTokenFetch = 0;
  private readonly TOKEN_FETCH_COOLDOWN = 10000; // 10 seconds

  private constructor() {
    this.client = StreamChat.getInstance("xgjgz7gad86c");
  }

  public static getInstance(): StreamService {
    if (!StreamService.instance) {
      StreamService.instance = new StreamService();
    }
    return StreamService.instance;
  }

  public getClient(): StreamChat {
    return this.client;
  }

  // Smart token management
  private async getValidStreamToken(): Promise<string | null> {
    const store = useDataStore.getState();
    const currentToken = store.streamToken;

    console.log("Checking token validity...");

    // Step 1: Check if current token exists and looks valid
    if (this.isTokenValid(currentToken)) {
      console.log("Using existing token from store");
      return currentToken;
    }

    // Step 2: If token fetch is already in progress, wait for it
    if (this.tokenFetchPromise) {
      console.log("Token fetch in progress, waiting...");
      return await this.tokenFetchPromise;
    }

    // Step 3: Check cooldown
    const now = Date.now();
    if (now - this.lastTokenFetch < this.TOKEN_FETCH_COOLDOWN) {
      console.log("Token fetch on cooldown");
      return null;
    }

    // Step 4: Fetch new token
    this.tokenFetchPromise = this.fetchTokenFromAPI();
    const token = await this.tokenFetchPromise;
    this.tokenFetchPromise = null;

    return token;
  }

  private async fetchTokenFromAPI(): Promise<string | null> {
    try {
      console.log("Fetching token from API...");
      this.lastTokenFetch = Date.now();

      const store = useDataStore.getState();
      const user = store.userData;

      if (!user?.id || !user?.userName) {
        throw new Error("User data not available");
      }

      const response = await api.post("/stream/token", {
        userId: user.id,
        userName: user.userName,
      });

      if (response.data?.streamToken) {
        store.actions.setStreamToken(response.data.streamToken);
        console.log("Token fetched and stored successfully");
        return response.data.streamToken;
      }

      throw new Error("No token received from API");
    } catch (error) {
      console.error("Token fetch failed:", error);
      return null;
    }
  }

  private isTokenValid(token: string | null): boolean {
    if (!token || token.trim() === "") return false;

    try {
      const parts = token.split(".");
      return parts.length >= 2; // Basic JWT structure check
    } catch {
      return false;
    }
  }

  // Connection management with smart token handling
  public async ensureConnection(
    userId: string,
    userName: string,
    userAvatar?: string,
  ): Promise<boolean> {
    // If already connected with same user, return true
    if (
      this.isConnected &&
      this.currentUserId === userId &&
      this.client.userID
    ) {
      console.log("Already connected with user:", userId);
      return true;
    }

    // If connection is in progress, wait for it
    if (this.connectionPromise) {
      console.log("Connection in progress, waiting...");
      await this.connectionPromise;
      return this.isConnected && this.client.userID !== undefined;
    }

    // Start new connection
    this.connectionPromise = this.doConnect(userId, userName, userAvatar);
    await this.connectionPromise;
    this.connectionPromise = null;

    return this.isConnected && this.client.userID !== undefined;
  }

  private async doConnect(
    userId: string,
    userName: string,
    userAvatar?: string,
  ): Promise<void> {
    try {
      console.log("Connecting user to Stream:", userId);

      // Step 1: Get valid token
      const token = await this.getValidStreamToken();
      if (!token) {
        throw new Error("Failed to get valid Stream token");
      }

      // Step 2: Disconnect if connected with different user
      if (this.client.userID && this.client.userID !== userId) {
        console.log("Disconnecting previous user...");
        await this.client.disconnectUser();
        this.isConnected = false;
        this.currentUserId = null;
      }

      // Step 3: Connect user
      if (!this.client.userID || this.client.userID !== userId) {
        await this.client.connectUser(
          {
            id: userId,
            name: userName,
            image:
              userAvatar ||
              `https://ui-avatars.com/api/?name=${userName}&background=random`,
          },
          token,
        );
      }

      this.isConnected = true;
      this.currentUserId = userId;
      console.log("Stream connection successful");
    } catch (error) {
      console.error("Stream connection failed:", error);
      this.isConnected = false;
      this.currentUserId = null;
      throw error;
    }
  }

  // Force token refresh (for error recovery)
  public async forceTokenRefresh(): Promise<string | null> {
    console.log("Force refreshing token...");

    // Cancel any ongoing fetch
    this.tokenFetchPromise = null;
    this.lastTokenFetch = 0; // Reset cooldown

    return await this.getValidStreamToken();
  }

  // Check connection status
  public isUserConnected(userId: string): boolean {
    return (
      this.isConnected &&
      this.currentUserId === userId &&
      this.client.userID !== undefined &&
      this.client.wsConnection?.isHealthy
    );
  }

  // Get current connection status
  public getConnectionStatus() {
    return {
      isConnected: this.isConnected,
      currentUserId: this.currentUserId,
      hasToken: this.isTokenValid(useDataStore.getState().streamToken),
      clientConnected: !!this.client.userID,
    };
  }

  // Disconnect user
  public async disconnect(): Promise<void> {
    if (this.client.userID) {
      console.log("Disconnecting from Stream");
      await this.client.disconnectUser();
      this.isConnected = false;
      this.currentUserId = null;
    }
  }
}

export const streamService = StreamService.getInstance();
