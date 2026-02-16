export interface GetUserDetailsPayload {
  mobileNumber: string;
}

export interface UserDetailsResponse {
  id: number;
  userId: string;
  name: string;
  mobileNumber: string;
  emailAddress?: string;
  status: string;
  profileImageUrl: string;
  profileImageVerified?: boolean;
  mobileVerified: boolean;
  emailVerified: boolean;
  blocked: boolean;
  age: number;
  gender: string;
  city: string;
  admin: boolean;
  createdAt: string;
  updatedAt: string;
}

export type UpdateUserDetailsResponse = UserDetailsResponse;

export interface UpdateUserDetailsPayload {
  userId: string;
  name?: string | null;
  emailAddress?: string | null;
  mobileNumber?: string | null;
  profileImageUrl?: string | null;
  profileImageVerified?: boolean | null;
  mobileVerified?: boolean | null;
  emailVerified?: boolean | null;
  blocked?: boolean | null;
  age?: number | null;
  gender?: string | null;
  city?: string | null;
  deviceId?: string | null;
  pushToken?: string | null;
  admin?: boolean | null;
  adminName?: string | null;
}
