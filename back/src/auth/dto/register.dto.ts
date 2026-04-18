import { IsEmail, IsString, MinLength, Matches } from 'class-validator'

export class RegisterDto {
  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, {
    message: 'Password must contain at least: 1 uppercase letter, 1 lowercase letter, 1 number, 1 special character (@$!%*?&)'
  })
  password: string

  @IsString()
  role: string
}