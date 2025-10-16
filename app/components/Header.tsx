import React from "react";

const Header = () => {
  return (
    <div className="py-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
          User Management
        </h1>
        <p className="text-lg text-slate-600">
          Manage and organize your team members
        </p>
      </div>
    </div>
  );
};

export default Header;
