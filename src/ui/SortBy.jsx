import { useSearchParams } from "react-router";
import Select from "./Select";

function SortBy({ options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  function handleSelect(e) {
    searchParams.set("sortBy", e.target.value);
    setSearchParams(searchParams);
  }

  const sortBy = searchParams.get("sortBy") || "";

  return (
    <Select
      options={options}
      value={sortBy}
      onChange={handleSelect}
      type="white"
      name="sortby"
      id="sortby"
    />
  );
}

export default SortBy;
