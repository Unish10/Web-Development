// This DTO defines validation rules for the Register form.
// Change the decorators to update validation rules and error messages.

import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
} from "class-validator";

export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: "Full name is required" })
  name!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  password!: string;

  @IsNotEmpty({ message: "Confirm password is required" })
  confirmPassword!: string;
}