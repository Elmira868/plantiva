import { User2Icon } from "lucide-react";

const UserAccount = () => {
  return (
     <button
            type="button"
            aria-label="User account"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-green-50 hover:text-green-700"
          >
            <User2Icon size={21} />
          </button>
  )
}

export default UserAccount