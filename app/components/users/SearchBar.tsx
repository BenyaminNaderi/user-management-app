"use client";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import React, { useState } from "react";
import AddUserDialog from "./AddUserDialog";
import { User } from "@/types/user";

interface SearchBarProps {
  onSearch?: (searchTerm: string) => void;
  onAddUser?: (userData: Omit<User, 'id' | 'joinedDate'>) => Promise<void>;
  loading?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onAddUser, loading }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-12">
      <div className="relative flex-1">
        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
        <Input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Search users by name, email, or role..."
          className="pl-10 h-12 text-base border-slate-300 focus:border-slate-500 transition-all duration-200"
        />
      </div>
      <div className="flex items-center gap-2">
        <AddUserDialog onAddUser={onAddUser || (() => Promise.resolve())} loading={loading} />
      </div>
    </div>
  );
};

export default SearchBar;
