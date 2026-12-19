/**
 * @fileoverview Sabi Auth Library Entry Point
 * Exports both Client-side Provider/Hook and Server-side Middleware/Session helpers.
 */

import { SabiAuthProvider, useAuth } from "./SabiAuthProvider";

// 1. Re-export Client Components
export { SabiAuthProvider, useAuth };

// 2. Re-export Domain Types (v0.3.0)
export type { SabiAuthConfig, SabiUser, AuthContextType } from "./core/domain";

// 2. Re-export Application Services
export {
  createAdminMiddleware,
  deriveAdminSessionToken,
  getAuthUserAction,
  getSabiServerSession,
  getSabiVerifiedSession,
  loginAdmin,
  deleteUserSessionAction,
  resolveUserIdentityAction,
  updateLockedFieldAction,
} from "./application/admin.service";
