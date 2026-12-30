// This DTO defines validation rules for the Login form.
// Change the decorators below to update validation rules and error messages.

import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginDto {
  @IsNotEmpty({ message: "Email is required" })
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  password!: string;
}