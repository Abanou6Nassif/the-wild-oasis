import { useEffect } from "react";
import { useRef } from "react";

export function useOutsideClick(cb) {
  const ref = useRef();

  useEffect(
    function () {
      function handleClick(e) {
        console.log(e.target);
        if (ref.current && !ref.current.contains(e.target)) {
          cb();
        }
      }
      document.addEventListener("click", handleClick, true);
      return () => document.removeEventListener("click", handleClick, true);
    },
    [cb],
  );

  return { ref };
}
