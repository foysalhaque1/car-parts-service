export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/products/add"], // protect this route
};

