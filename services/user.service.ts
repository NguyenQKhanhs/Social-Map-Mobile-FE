import api from "./api";

/**
 * User model (mobile)
 */
export interface User {
  id: number;
  username: string;
  full_name: string;
  avatar_url: string | null;
  gender: "male" | "female" | "other" | null;
  bio: string | null;
  date_of_birth: string | null;
  coins: number;
}

/**
 * Get current user profile
 */
export const getCurrentUser = async (): Promise<User> => {
  const { data } = await api.get<User>("/KT_Dev/users/my");
  return data;
};

/**
 * Update current user profile
 */
export const updateUser = async (
  userData: Partial<
    Pick<User, "username" | "full_name" | "avatar_url" | "gender" | "bio">
  >
): Promise<User> => {
  const { data } = await api.patch<User>(
    "/KT_Dev/users/update",
    userData
  );
  return data;
};

/**
 * Find user by email
 */
export const findUserByEmail = async (
  email: string
): Promise<User> => {
  const { data } = await api.get<User>(
    `/KT_Dev/users/find/${encodeURIComponent(email)}`
  );
  return data;
};
