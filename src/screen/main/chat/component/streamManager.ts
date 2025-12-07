import { StreamChat } from "stream-chat";

class StreamManager {
  private static instance: StreamManager;
  private client: StreamChat;
  private connectionPromise: Promise<void> | null = null;
  private isConnected = false;
  private currentUserId: string | null = null;

  private constructor() {
    this.client = StreamChat.getInstance("cqp23z2u2u68");
  }

  public static getInstance(): StreamManager {
    if (!StreamManager.instance) {
      StreamManager.instance = new StreamManager();
    }
    return StreamManager.instance;
  }

  public getClient(): StreamChat {
    return this.client;
  }

  public async connectUser(
    userId: string,
    userName: string,
    userAvatar: string | undefined,
    token: string,
  ): Promise<void> {
    // If already connected with same user, return
    if (
      this.currentUserId === userId &&
      this.isConnected &&
      this.client.userID
    ) {
      console.log("Already connected with user:", userId);
      return;
    }

    // If connection is in progress, wait for it
    if (this.connectionPromise) {
      console.log("Connection in progress, waiting...");
      await this.connectionPromise;
      return;
    }

    // Start new connection
    this.connectionPromise = this._doConnect(
      userId,
      userName,
      userAvatar,
      token,
    );
    await this.connectionPromise;
    this.connectionPromise = null;
  }

  private async _doConnect(
    userId: string,
    userName: string,
    userAvatar: string | undefined,
    token: string,
  ): Promise<void> {
    try {
      // Disconnect if connected with different user
      if (this.client.userID && this.client.userID !== userId) {
        console.log("Disconnecting previous user...");
        await this.client.disconnectUser();
        this.isConnected = false;
        this.currentUserId = null;
      }

      // Connect new user
      if (!this.client.userID || this.client.userID !== userId) {
        console.log("Connecting user to Stream:", userId);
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
      console.log("Stream user connected successfully");
    } catch (error) {
      this.isConnected = false;
      this.currentUserId = null;
      console.error("Stream connection failed:", error);
      throw error;
    }
  }

  public isUserConnected(userId: string): boolean {
    return (
      this.isConnected && this.currentUserId === userId && !!this.client.userID
    );
  }

  public async disconnect(): Promise<void> {
    if (this.client.userID) {
      await this.client.disconnectUser();
      this.isConnected = false;
      this.currentUserId = null;
    }
  }
}

export const streamManager = StreamManager.getInstance();
