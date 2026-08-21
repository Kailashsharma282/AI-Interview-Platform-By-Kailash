export class RegisterDto {
  email!: string;
  password!: string;
  name!: string;
  target_role?: string;
  experience_level?: string;
}

export class LoginDto {
  email!: string;
  password!: string;
}
