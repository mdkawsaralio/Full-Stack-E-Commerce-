import React, { useState } from "react";

const users = [
  {
    id: 1,
    name: "John Smith",
    email: "johnsmith@gmail.com",
    phone: "+1 234 567 890",
    role: "Admin",
    date: "12 Nov 2026",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@gmail.com",
    phone: "+1 345 678 901",
    role: "Customer",
    date: "15 Nov 2026",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@gmail.com",
    phone: "+1 456 789 012",
    role: "Customer",
    date: "18 Nov 2026",
    status: "Inactive",
    image: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@gmail.com",
    phone: "+1 567 890 123",
    role: "Customer",
    date: "20 Nov 2026",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=44",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@gmail.com",
    phone: "+1 678 901 234",
    role: "Manager",
    date: "22 Nov 2026",
    status: "Active",
    image: "https://i.pravatar.cc/150?img=13",
  },
];

function UserTable() {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.phone.includes(search),
  );

  return (
    <div className="relative overflow-x-auto border border-gray-200 rounded-md mt-12 pl-2 pr-2 bg-white">
      {/* Header */}
      <div className="mx-auto mt-6 mb-5 px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-5 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">User List</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your registered users
            </p>
          </div>

          <div>
            <input
              type="search"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 border border-gray-200 bg-gray-50 rounded-lg px-4 py-2 text-sm outline-none focus:border-green-500 focus:bg-white transition"
            />
          </div>
        </div>
      </div>

      {/* User Table */}
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="text-xs uppercase bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-3 font-semibold">User</th>
            <th className="px-5 py-3 font-semibold">Phone</th>
            <th className="px-5 py-3 font-semibold">Role</th>
            <th className="px-5 py-3 font-semibold">Joined Date</th>
            <th className="px-5 py-3 font-semibold">Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                {/* User Photo and Details */}
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.image}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200"
                    />

                    <div>
                      <p className="font-semibold text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                </td>

                {/* Phone */}
                <td className="px-5 py-3 whitespace-nowrap">{user.phone}</td>

                {/* Role */}
                <td className="px-5 py-3">
                  <span className="text-gray-700">{user.role}</span>
                </td>

                {/* Joined Date */}
                <td className="px-5 py-3 whitespace-nowrap">{user.date}</td>

                {/* Status */}
                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-8 text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;
