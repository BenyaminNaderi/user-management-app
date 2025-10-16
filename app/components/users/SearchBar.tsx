"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusIcon, SearchIcon } from "lucide-react";
import React, { useState } from "react";

interface SearchBarProps {
  onSearch?: (searchTerm: string) => void;
  onAddUser?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onAddUser }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleAddUser = () => {
    onAddUser?.();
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
        <Button
          variant="default"
          onClick={handleAddUser}
          className="h-12 w-full sm:w-32 bg-slate-900 hover:bg-slate-800 transition-colors duration-200 shadow-sm"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;
