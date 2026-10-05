import { useMonthlyFeeStore } from "@/store/mpuntlyfee";

export const MountlyfeeFilter = () => {
  const { mountlyfeefilrter, Filters } = useMonthlyFeeStore();

  const handleSelectChange = (key: string, value: string) => {
    let processedValue: any = value;

    if (key === "is_paid") {
      if (value === "all") processedValue = undefined;
      else processedValue = value === "true";
    } else if (value === "all") {
      processedValue = "";
    }

    Filters({
      ...mountlyfeefilrter,
      [key]: processedValue,
      page: 1,
    });
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="flex items-center gap-2">
      <select
        value={mountlyfeefilrter.month || "all"}
        onChange={(e) => handleSelectChange("month", e.target.value)}
        className="h-9 rounded-lg border border-neutral-800 bg-neutral-900 px-3 text-xs text-neutral-300 transition focus:border-neutral-700 focus:outline-none"
      >
        <option value="all">All Months</option>
        {months.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      <select
        value={mountlyfeefilrter.is_paid === undefined ? "all" : String(mountlyfeefilrter.is_paid)}
        onChange={(e) => handleSelectChange("is_paid", e.target.value)}
        className="h-9 rounded-lg border border-neutral-800 bg-neutral-900 px-3 text-xs text-neutral-300 transition focus:border-neutral-700 focus:outline-none"
      >
        <option value="all">All Status</option>
        <option value="true">Paid</option>
        <option value="false">Unpaid</option>
      </select>
    </div>
  );
};

export default MountlyfeeFilter;
