import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function CabinTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="discount"
        options={[
          { label: "All", value: "all" },
          { label: "No Discount", value: "no-discount" },
          { label: "With Discount", value: "with-discount" },
        ]}
      />
      <SortBy
        options={[
          { label: "sort by name (A - Z)", value: "name-asc" },
          { label: "sort by name (Z - A)", value: "name-desc" },
          {
            label: "sort by regularPrice (Low to High)",
            value: "regularPrice-asc",
          },
          {
            label: "sort by regularPrice (High to Low)",
            value: "regularPrice-desc",
          },
          {
            label: "sort by maxCapacity (Low to High)",
            value: "maxCapacity-asc",
          },
          {
            label: "sort by maxCapacity (High to Low)",
            value: "maxCapacity-desc",
          },
        ]}
      />
    </TableOperations>
  );
}

export default CabinTableOperations;
