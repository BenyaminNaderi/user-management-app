import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "@/types/user";
import {
  EditIcon,
  TrashIcon,
  MailIcon,
  BriefcaseIcon,
  CalendarIcon,
} from "lucide-react";
import React from "react";

interface UserCardProps {
  user: User;
  onEdit?: (user: User) => void;
  onDelete?: (user: User) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onEdit, onDelete }) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-black text-white";
      case "inactive":
        return "bg-gray-400 text-white";
      case "pending":
        return "bg-yellow-500 text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  const handleEdit = () => {
    onEdit?.(user);
  };

  const handleDelete = () => {
    onDelete?.(user);
  };

  return (
    <Card className=" p-6  shadow group hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 will-change-transform motion-reduce:transform-none border-slate-200 hover:border-slate-300">
      {/* Header Section */}
      <div className="flex items-start justify-between mb-4">
        {/* Avatar */}
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-gray-700 font-semibold text-sm">
            {getInitials(user.name)}
          </span>
        </div>

        {/* Status Badge */}
        <div
          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
            user.status
          )}`}
        >
          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
        </div>
      </div>

      {/* User Information */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">{user.name}</h3>

        <div className="space-y-3">
          {/* Email */}
          <div className="flex items-center gap-3">
            <MailIcon className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700 text-sm">{user.email}</span>
          </div>

          {/* Role */}
          <div className="flex items-center gap-3">
            <BriefcaseIcon className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700 text-sm">{user.role}</span>
          </div>

          {/* Joined Date */}
          <div className="flex items-center gap-3">
            <CalendarIcon className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700 text-sm">
              Joined {user.joinedDate}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleEdit}
          className="flex-1 h-9 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          <EditIcon className="h-4 w-4 mr-2" />
          Edit
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleDelete}
          className="flex-1 h-9 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          <TrashIcon className="h-4 w-4 mr-2" />
          Delete
        </Button>
      </div>
    </Card>
  );
};

export default UserCard;
