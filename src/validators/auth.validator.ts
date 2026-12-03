import z from "zod";

export const registerSchema = z.object({
  body: z.object({
    full_name: z
      .string({
        error: (issue) =>
          issue.input === null
            ? "full name is required"
            : "full name must be string",
      })
      .min(4, "full name must be 3 long character long")
      .max(100, "full name should not exceed than 100 character"),
    email: z.email({
      error: (issue) =>
        issue.input === undefined
          ? "email is required"
          : "Invalid email format",
    }),
    password: z
      .string({
        error: (issue) =>
          issue.input === null
            ? "password is required"
            : "password must be string",
      })
      .min(8, "password should contain at least 8 character")
      .max(100, "password should not exceed than 100 character long"),
    phone: z.coerce.number({
      error: (issue) =>
        issue.input === null ? "phone is required" : "phone must be number",
    }),
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({}),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.email({
      error: (issue) =>
        issue.input === undefined ? "email is required" : "Invalid Credentials",
    }),
    password: z.string({
      error: (issue) =>
        issue.input === null ? "password is required" : "Invalid Credentials ",
    }),
  }),
});
