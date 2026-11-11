"use client";

import Link from "next/link";
import { User2, LogIn, UserPlus, Leaf } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const UserAccount = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="User account menu"
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-green-800 transition-all hover:bg-green-100 hover:text-green-900 focus-visible:ring-2 focus-visible:ring-green-600"
      >
        <User2 className="h-5 w-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-60 rounded-xl border border-green-100 bg-white p-2 shadow-lg"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-2 px-3 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-primary">
              <Leaf size={19} />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-gray-900">
                Welcome!
              </span>
              <span className="text-xs font-normal text-gray-500">
                Access your account
              </span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-green-100" />

        <DropdownMenuItem
          render={<Link href="/login" />}
          className="gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 focus:bg-green-50 focus:text-primary"
        >
          <LogIn size={18} className="text-primary font-inter" />
          Login
        </DropdownMenuItem>

        <DropdownMenuItem
          render={<Link href="/sign-up" />}
          className="gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 focus:bg-green-50 focus:text-primary"
        >
          <UserPlus size={18} className="text-primary font-inter" />
          Sign Up
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserAccount;
