import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

type MonthlyFee = {
  id: number;
  month: string;
  remaining_balance: number;
  is_paid: boolean;
  member?: {
    id: number;
    full_name: string;
    phone_number?: string;
    email?: string;
  };
};

type Props = {
  monthlyFees: MonthlyFee[];
  value: MonthlyFee | null;
  onValueChange: (fee: MonthlyFee | null) => void;
};

export function MonthlyFeeCombobox({
  monthlyFees,
  value,
  onValueChange,
}: Props) {
  const unpaidFees = monthlyFees.filter(
    (fee) => !fee.is_paid
  );

  return (
    <Combobox
      items={unpaidFees}
      value={value}
      onValueChange={onValueChange}
      itemToStringLabel={(fee) =>
        fee?.member?.full_name ?? ""
      }
    >
      <ComboboxInput
        placeholder="Search member..."
      />

      <ComboboxContent>
        <ComboboxEmpty>
          No member found.
        </ComboboxEmpty>

        <ComboboxList>
          {(fee) => (
            <ComboboxItem
              key={fee.id}
              value={fee}
            >
              <div className="flex flex-col">
                <span>
                  {fee.member?.full_name}
                </span>

                <span className="text-xs text-muted-foreground">
                  {fee.member?.phone_number ?? "No phone"} ·{" "}
                  {fee.month}
                </span>
              </div>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}