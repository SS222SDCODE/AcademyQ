
import { createApi } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../config/supabase";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: async () => ({ data: null }),
  endpoints: (builder) => ({
    // 1. Register user
    registerUser: builder.mutation({
      async queryFn({ email, password, name, file }) {
        try {
          // Signup
          const { data: signUpData, error: signUpError } =
            await supabase.auth.signUp({
              email,
              password,
            });
          if (signUpError) return { error: signUpError };

          const userId = signUpData?.user?.id;
          if (!userId)
            return { error: new Error("User ID not found after signup") };

          let avatar_url = null;

          if (file) {
            const fileExt = file.name.split(".").pop();
            const filePath = `avatars/${userId}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
              .from("avatars")
              .upload(filePath, file);

            if (uploadError) return { error: uploadError };

            const { data: publicUrlData } = supabase.storage
              .from("avatars")
              .getPublicUrl(filePath);

            avatar_url = publicUrlData.publicUrl;
          }

          // Update profile
          const { error: updateError } = await supabase.auth.updateUser({
            data: {
              name,
              ...(avatar_url && { avatar_url }),
            },
          });

          if (updateError) return { error: updateError };

          return { data: signUpData };
        } catch (err) {
          return { error: err };
        }
      },
    }),

    // 2. Login user
    loginUser: builder.mutation({
      async queryFn({ email, password }) {
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) return { error };

          return { data };
        } catch (err) {
          return { error: err };
        }
      },
    }),

    // 3. Logout user
    logoutUser: builder.mutation({
      async queryFn() {
        try {
          const { error } = await supabase.auth.signOut();
          if (error) return { error };
          return { data: "Logged out successfully" };
        } catch (err) {
          return { error: err };
        }
      },
    }),

    getUser: builder.query({
      async queryFn() {
        try {
          const { data, error } = await supabase.auth.getUser();
          if (error || !data?.user) return { data: null }; // return null if not logged in
          return { data: data.user };
        } catch (err) {
          return { error: err };
        }
      },
    
      keepUnusedDataFor: 0,
      refetchOnMountOrArgChange: true,
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useGetUserQuery,
} = authApi;
