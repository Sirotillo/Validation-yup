import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../api/userApi";
import type { User } from "../types/user";

type FormData = Omit<User, "id"> & { confirmPassword: string };
const schema = yup.object().shape({
  fullName: yup.string().required("Full name is required"),
  username: yup.string().required("Username is required"),
  email: yup.string().email().required("Valid email is required"),
  phoneNumber: yup.string().required("Phone number is required"),
  password: yup.string().min(6).required("Password must be 6+ chars"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
  gender: yup
    .string()
    .oneOf(["male", "female", "notsay"], "Select a valid gender")
    .required("Gender is required"),
});
export default function RegisterForm() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (user: Omit<User, "id">) => createUser(user),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    const { confirmPassword, ...rest } = data;
    mutation.mutate(rest);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 flex flex-col gap-4"
    >
      <h2 className="text-2xl font-bold text-center">Registration</h2>

      <input
        {...register("fullName")}
        placeholder="Full Name"
        className="p-2 border rounded-lg dark:bg-gray-700"
      />
      <p className="text-red-500 text-sm">{errors.fullName?.message}</p>

      <input
        {...register("username")}
        placeholder="Username"
        className="p-2 border rounded-lg dark:bg-gray-700"
      />
      <p className="text-red-500 text-sm">{errors.username?.message}</p>

      <input
        {...register("email")}
        placeholder="Email"
        className="p-2 border rounded-lg dark:bg-gray-700"
      />
      <p className="text-red-500 text-sm">{errors.email?.message}</p>

      <input
        {...register("phoneNumber")}
        placeholder="Phone Number"
        className="p-2 border rounded-lg dark:bg-gray-700"
      />
      <p className="text-red-500 text-sm">{errors.phoneNumber?.message}</p>

      <input
        type="password"
        {...register("password")}
        placeholder="Password"
        className="p-2 border rounded-lg dark:bg-gray-700"
      />
      <p className="text-red-500 text-sm">{errors.password?.message}</p>

      <input
        type="password"
        {...register("confirmPassword")}
        placeholder="Confirm Password"
        className="p-2 border rounded-lg dark:bg-gray-700"
      />
      <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>

      <select
        {...register("gender")}
        className="p-2 border rounded-lg dark:bg-gray-700"
      >
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="notsay">Prefer not to say</option>
      </select>

      <button
        type="submit"
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-xl hover:opacity-90 transition"
      >
        Register
      </button>
    </form>
  );
}
