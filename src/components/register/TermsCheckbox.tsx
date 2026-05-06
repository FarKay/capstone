type Props = {
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
};

export default function TermsCheckbox({ checked, onChange, error }: Props) {
  return (
    <div className="flex flex-col gap-2 mt-[23px]">
      <div className="flex items-center gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="size-3.5"
        />

        <p className="text-[10px] sm:text-xs text-white">
          I agreed with the event terms and conditions
        </p>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
