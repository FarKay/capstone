type Option = {
  label: string;
  value: string;
};

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: Option[];
  error?: string;
};

export default function FormSelect({
  label,
  value,
  onChange,
  placeholder,
  options,
  error,
}: Props) {
  return (
    <div className="flex flex-col gap-[5px] sm:gap-[11px]">
      <label className="text-[13px] sm:text-sm text-white">{label}</label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="sm:h-[47px] h-[39px] w-full border border-[#FFFFFF] bg-[#FFFFFF08] rounded px-[10px] sm:px-[29px] text-white"
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
