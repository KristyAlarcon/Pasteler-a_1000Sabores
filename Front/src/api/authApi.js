import { request } from "./client";

export const login = (username, password) => request("/web/auth/login","POST",{username,password});
export const registro = (username, password) => request("/web/auth/registro","POST",{username,password});