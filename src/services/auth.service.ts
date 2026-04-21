import { auth, currentUser } from '@clerk/nextjs/server';

export const AuthService = {
  /**
   * Get the current session ID and user ID
   */
  async getSession() {
    const session = await auth();
    return {
      userId: session.userId,
      sessionId: session.sessionId,
    };
  },

  /**
   * Get full user details from Clerk
   */
  async getUser() {
    const user = await currentUser();
    if (!user) return null;

    return {
      id: user.id,
      email: user.emailAddresses[0]?.emailAddress,
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl,
    };
  },

  /**
   * Check if user is authenticated, throws if not
   */
  async protect() {
    const { userId } = await auth();
    if (!userId) {
      throw new Error('Unauthorized: Authentication required');
    }
    return userId;
  }
};
