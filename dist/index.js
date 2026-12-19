"use strict";
/**
 * @fileoverview Sabi Auth Library Entry Point
 * Exports both Client-side Provider/Hook and Server-side Middleware/Session helpers.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLockedFieldAction = exports.resolveUserIdentityAction = exports.deleteUserSessionAction = exports.loginAdmin = exports.getSabiVerifiedSession = exports.getSabiServerSession = exports.getAuthUserAction = exports.deriveAdminSessionToken = exports.createAdminMiddleware = exports.useAuth = exports.SabiAuthProvider = void 0;
const SabiAuthProvider_1 = require("./SabiAuthProvider");
Object.defineProperty(exports, "SabiAuthProvider", { enumerable: true, get: function () { return SabiAuthProvider_1.SabiAuthProvider; } });
Object.defineProperty(exports, "useAuth", { enumerable: true, get: function () { return SabiAuthProvider_1.useAuth; } });
// 2. Re-export Application Services
var admin_service_1 = require("./application/admin.service");
Object.defineProperty(exports, "createAdminMiddleware", { enumerable: true, get: function () { return admin_service_1.createAdminMiddleware; } });
Object.defineProperty(exports, "deriveAdminSessionToken", { enumerable: true, get: function () { return admin_service_1.deriveAdminSessionToken; } });
Object.defineProperty(exports, "getAuthUserAction", { enumerable: true, get: function () { return admin_service_1.getAuthUserAction; } });
Object.defineProperty(exports, "getSabiServerSession", { enumerable: true, get: function () { return admin_service_1.getSabiServerSession; } });
Object.defineProperty(exports, "getSabiVerifiedSession", { enumerable: true, get: function () { return admin_service_1.getSabiVerifiedSession; } });
Object.defineProperty(exports, "loginAdmin", { enumerable: true, get: function () { return admin_service_1.loginAdmin; } });
Object.defineProperty(exports, "deleteUserSessionAction", { enumerable: true, get: function () { return admin_service_1.deleteUserSessionAction; } });
Object.defineProperty(exports, "resolveUserIdentityAction", { enumerable: true, get: function () { return admin_service_1.resolveUserIdentityAction; } });
Object.defineProperty(exports, "updateLockedFieldAction", { enumerable: true, get: function () { return admin_service_1.updateLockedFieldAction; } });
