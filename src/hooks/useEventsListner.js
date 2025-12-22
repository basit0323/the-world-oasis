import { useEffect, useRef } from "react";

function useEventsListner(handler, listnerCapture = true) {
  const ref = useRef();

  useEffect(
    function () {
      function handleClick(e) {
        if (ref.current && !ref.current.contains(e.target)) {
          handler();
        }
      }

      document.addEventListener("click", handleClick, listnerCapture);

      return () =>
        document.removeEventListener("click", handleClick, listnerCapture);
    },
    [handler, listnerCapture]
  );

  return ref;
}

export default useEventsListner;
