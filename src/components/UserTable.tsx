import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, deleteUser } from "../api/userApi";
import type { User } from "../types/user";

export default function UserTable() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const mutation = useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError) return <p className="text-center text-red-500">Error!</p>;

  return (
    <div className="overflow-x-auto max-w-4xl mx-auto mt-6">
      <table className="table-auto w-full bg-white dark:bg-gray-800 shadow-md rounded-xl">
        <thead className="bg-indigo-500 text-white">
          <tr>
            <th className="p-2">Full Name</th>
            <th className="p-2">Username</th>
            <th className="p-2">Email</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Gender</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {data && Array.isArray(data.data) && data.data.map((user: User) => (
            <tr key={user.id} className="border-b dark:border-gray-700">
              <td className="p-2">{user.fullName}</td>
              <td className="p-2">{user.username}</td>
              <td className="p-2">{user.email}</td>
              <td className="p-2">{user.phoneNumber}</td>
              <td className="p-2">{user.gender}</td>
              <td className="p-2">
                <button
                  onClick={() => mutation.mutate(user.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
