import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useCreateCabin() {
  const queryClient = useQueryClient();
  const { isPending: isCreating, mutate: createNewCabin } = useMutation({
    mutationFn: (newCabinData) => createEditCabin(newCabinData),
    onSuccess: (createdCabin) => {
      toast.success(`Cabin ${createdCabin.name} created successfuly`);
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { isCreating, createNewCabin };
}
