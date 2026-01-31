import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
function Button(props) {

  const { children, onClick, className, disabled, loading, count , setCount} = props;

  const handleClick = () => {
   if(onClick) {
    onClick();
   } else {
    setCount(count + 1);
    console.log("Count: ", count);
   }
  }

  return (
    <button
      className={twMerge(
        "bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600",
        className,
      )}
      onClick={handleClick}
      disabled={disabled}
      loading={loading}
    >
      {children} {count}
    </button>
  );
}

export default Button;
