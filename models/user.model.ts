export type UserRole =
  | "guest"
  | "host"
  | "admin"
  | "super_admin";

export type UserStatus =
  | "active"
  | "inactive"
  | "suspended"
  | "deleted";

export interface IUserProfile {
  firstName: string;

  lastName: string;

  fullName: string;

  avatar: string;

  gender?: "male" | "female";

  birthday?: string;

  bio?: string;
}

export interface IUserContact {
  email: string;

  phone: string;

  countryCode: string;

  address?: IUserAddress;
}

export interface IUserAddress {
  country: string;

  province: string;

  city: string;

  district: string;

  postalCode: string;

  fullAddress: string;
}

export interface IUserPreference {
  language: string;

  currency: string;

  timezone: string;

  darkMode: boolean;

  emailNotification: boolean;

  pushNotification: boolean;
}

export interface IUserVerification {
  emailVerified: boolean;

  phoneVerified: boolean;

  identityVerified: boolean;
}

export interface IUserLoyalty {
  point: number;

  level: "bronze" | "silver" | "gold" | "platinum";
}

export interface IUser {
  id: string;
  role: UserRole;
  status: UserStatus;
  profile: IUserProfile;
  contact: IUserContact;
  preferences: IUserPreference;
  verification: IUserVerification;
  loyalty: IUserLoyalty;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}