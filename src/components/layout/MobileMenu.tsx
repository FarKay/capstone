import { CloseIcon } from "@/icons/closeicon";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-[80%] max-w-[348px] bg-[#150E28] p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 border border-[#D434FE] rounded-full p-2"
        >
          <CloseIcon size={11} />
        </button>

        <div className="mt-16 flex flex-col gap-6">
          <p>Timeline</p>
          <p>Overview</p>
          <p>FAQs</p>
          <p>Contact</p>
        </div>

        <button className="mt-6 bg-gradient-to-r from-[#FE34B9] to-[#903AFF] px-6 py-3 rounded">
          Register
        </button>
      </div>
    </div>
  );
}
