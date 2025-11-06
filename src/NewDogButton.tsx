import { useMutation, useQueryClient } from "@tanstack/react-query";

function NewDogButton() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    // fake mutation (Dog API has no POST)
    mutationFn: async () => {
      return new Promise((resolve) => setTimeout(resolve, 500)); // simulate API delay
    },

    onSuccess: () => {
      // invalidate the dog query so it refetches a new image
      queryClient.invalidateQueries({ queryKey: ["dog"] });
    },
  });

  return (
    <div style={{ marginTop: "1rem" }}>
      {mutation.isPending ? (
        "Fetching more pups..."
      ) : (
        <>
          {mutation.isError && <div>No more doggo</div>}
          {mutation.isSuccess && <div>New mug! 🐕</div>}

          <button onClick={() => mutation.mutate()}>
            More and more doggos! 🐶
          </button>
        </>
      )}
    </div>
  );
}

export default NewDogButton;
