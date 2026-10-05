import { useMemberStore } from "@/store/member_store";

export const Filters = () => {
  const { filters, Filter } = useMemberStore();

  const handleSelectChange = (key: string, value: string) => {
    // Waxay u beddelaysaa xarfo yaryar (lowercase) si uu backend-ku u garto
    const processedValue = value === "all" ? "" : value.toLowerCase();

    Filter({
      ...filters,
      [key]: processedValue,
      page: 1, 
    });
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={filters.status || "all"}
        onChange={(e) => handleSelectChange("status", e.target.value)}
        className="h-9 rounded-lg border border-neutral-800 bg-neutral-900 px-3 text-xs text-neutral-300 transition focus:border-neutral-700 focus:outline-none"
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <select
        value={filters.gender || "all"}
        onChange={(e) => handleSelectChange("gender", e.target.value)}
        className="h-9 rounded-lg border border-neutral-800 bg-neutral-900 px-3 text-xs text-neutral-300 transition focus:border-neutral-700 focus:outline-none"
      >
        <option value="all">All Genders</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>
  );
};

export default Filters;
