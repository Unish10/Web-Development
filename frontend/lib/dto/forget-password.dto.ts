// This DTO defines validation rules for the Forget Password form.
// Change the decorators to update validation rules and error messages.

import { IsEmail, IsNotEmpty } from "class-validator";

export class ForgetPasswordDto {
  @IsNotEmpty({ message: "Email is required" })
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;
}