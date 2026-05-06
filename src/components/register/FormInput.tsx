type Props = {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export default function FormInput({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
}: Props) {
  return (
    <div className="flex flex-col gap-[5px] sm:gap-[11px]">
      <label className="text-[13px] sm:text-sm text-white">{label}</label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="sm:h-[47px] h-[39px] w-full border border-[#FFFFFF] bg-[#FFFFFF08] rounded px-[29px] py-[14px] text-white"
      />

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
