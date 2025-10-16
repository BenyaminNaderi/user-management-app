"use client";
import React, { useState } from "react";
import { User } from "@/types/user";
import { CircleUser } from "lucide-react";
import UserCard from "../components/users/UserCard";
import SearchBar from "../components/users/SearchBar";

const sampleUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    role: "Product Manager",
    status: "active",
    joinedDate: "2024-01-15",
  },
  {
    id: "2",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Developer",
    status: "active",
    joinedDate: "2024-02-20",
  },
  {
    id: "3",
    name: "Emily Johnson",
    email: "emily.johnson@example.com",
    role: "Designer",
    status: "pending",
    joinedDate: "2024-03-10",
  },
];

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [users] = useState<User[]>(sampleUsers);

  // Filter users based on search term

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.joinedDate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    console.log("Searching for:", term);
  };

  const handleAddUser = () => {
    console.log("Add user clicked");
    // اینجا می‌توانید منطق اضافه کردن کاربر را پیاده‌سازی کنید
  };

  const handleEditUser = (user: User) => {
    console.log("Edit user:", user);
    // اینجا می‌توانید منطق ویرایش کاربر را پیاده‌سازی کنید
  };

  const handleDeleteUser = (user: User) => {
    console.log("Delete user:", user);
    // اینجا می‌توانید منطق حذف کاربر را پیاده‌سازی کنید
  };

  return (
    <div>
      <div className="bg-white p-2">
        <SearchBar onSearch={handleSearch} onAddUser={handleAddUser} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
            />
          ))
        ) : (
          <div className="col-span-full text-center ">
            <CircleUser className="h-20 w-20 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">
              No users found
            </h3>
            <p className="text-slate-500 ">
              Try adjusting your search or add a new user
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersPage;
