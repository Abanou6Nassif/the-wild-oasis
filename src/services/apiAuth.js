import supabase, { supabaseUrl } from "./supabase";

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

export async function updateCurrentUser({ password, fullName, avatar }) {
  // 1. Update password OR fullName
  let updateData;
  if (password) updateData = { password };
  if (fullName) updateData = { data: { fullName } };

  const { data, error } = await supabase.auth.updateUser(updateData);
  if (error) throw new Error(error.message);

  if (!avatar) return data;

  // 2. Upload the avatar image
  const fileName = `avatar-${data.user.id}-${Math.random()}`;

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);

  if (uploadError) throw new Error(uploadError.message);

  // 3. Update avatar in the user
  const { data: updatedUser, error: UpdateAvatarErr } =
    await supabase.auth.updateUser({
      data: {
        avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
      },
    });

  if (UpdateAvatarErr) throw new Error(error.message);

  return updatedUser;
}
