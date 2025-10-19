"use client";
import React, { useState } from "react";
import { User } from "@/types/user";
import { CircleUser } from "lucide-react";
import UserCard from "../components/users/UserCard";
import SearchBar from "../components/users/SearchBar";
import { useUsers } from "@/hooks/useUsers";
import { useToastContext } from "../components/ToastProvider";

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { users, loading, addUser, searchUsers } = useUsers();
  const { success, error } = useToastContext();

  // Get filtered users based on search term
  const filteredUsers = searchTerm ? searchUsers(searchTerm) : users;

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleAddUser = async (userData: Omit<User, 'id' | 'joinedDate'>) => {
    try {
      await addUser(userData);
      success("User Added Successfully!", `${userData.name} has been added to the system.`);
    } catch {
      error("Failed to Add User", "There was an error adding the user. Please try again.");
    }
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
        <SearchBar onSearch={handleSearch} onAddUser={handleAddUser} loading={loading} />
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
