

import { ShoppingBag } from "lucide-react";

const ShoppingCard = () => {
  return (
    <button
            type="button"
            aria-label="Shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-green-50 hover:text-green-700"
          >
            <ShoppingBag size={21} />
          </button>
  )
}

export default ShoppingCard