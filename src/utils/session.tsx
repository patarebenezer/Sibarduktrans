"use server";
import { cookies } from "next/headers";

export async function checkLogin() {
  const SessionData = cookies().get("nama")?.value;
  return SessionData !== undefined ? true : false;
}

export async function checkPermission() {
  const SessionData = cookies().get("permission")?.value;
  return JSON.parse(SessionData as string);
}

export async function getUsername() {
  const cookie = cookies();
  const username = cookie.get("nama")?.value;

  if (username) {
    return username;
  }

  throw new Error("Username not found in cookies");
}

export async function logout() {
  const cookie = cookies();

  const allCookies = cookie.getAll();

  allCookies.forEach((cookieItem) => {
    cookie.set(cookieItem.name, "", {
      maxAge: 0,
      path: "/",
    });
  });
}
