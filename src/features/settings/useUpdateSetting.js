import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSetting as updateSettingApi } from "../../services/apiSettings";
import toast from "react-hot-toast";

export function useUpdateSetting() {
  const queryClient = useQueryClient();
  const {
    isPending: isUpdating,
    mutate: updateSetting,
    error,
  } = useMutation({
    mutationFn: updateSettingApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success(`Setting updated successfuly`);
    },
    onError: (err) => {
      console.log(err);
      toast.error(err.message);
    },
  });

  return { isUpdating, updateSetting, error };
}
