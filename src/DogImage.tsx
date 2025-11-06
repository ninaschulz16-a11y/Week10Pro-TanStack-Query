import { useQuery } from "@tanstack/react-query";

async function fetchDog() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  return res.json();
}

export default function DogImage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dog"],
    queryFn: fetchDog,
  });

  if (isLoading) return <p>Loading dog...</p>;
  if (isError) return <p>Failed to fetch dog 😢</p>;

  return (
    <div>
      <img src={data.message} alt="Random Dog" width="300" style={{ borderRadius: "10px" }} />
    </div>
  );
}
