"use client";
import React, { useState } from "react";
import Header from "./components/Header";

import UsersPage from "./users/page";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-8">
          <div className="bg-white  p-6">
            <Header />
          </div>
          {/* Users Grid */}
          <UsersPage />
        </div>
      </div>
    </div>
  );
};

export default Home;
