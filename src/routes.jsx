import { lazy } from "react";

// Auth pages
export const Register = lazy(() => import("./pages/auth/Register"));

// App pages
export const Chat = lazy(() => import("./pages/Chat/ChatHome"));