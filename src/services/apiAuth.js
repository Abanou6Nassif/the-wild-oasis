import supabase from "./supabase";

export async function signup({ email, fullName, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);
  console.log(data);
  return data;
}

export async function getCurrentUser() {
  // Local check (Fast, unverified): It grabs the token from localStorage
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return null;

  // Server check (Reliable, verified): It takes that access_token from localStorage and sends a network request to Supabase's Auth backend (GET /auth/v1/user).
  // Supabase verifies the token's cryptographic signature,
  // checks its database to ensure the user wasn't deleted, banned, or logged out, and returns the fresh user record.
  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);
  return data?.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}
