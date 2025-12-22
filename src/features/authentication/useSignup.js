import { useMutation } from "@tanstack/react-query";
import { signup } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { isLoading, mutate: onSignup } = useMutation({
    mutationFn: signup,
    onSuccess: (user) => {
      toast.success(
        "Account created successfully! please verify your email address"
      );
    },
  });

  return { isLoading, onSignup };
}
