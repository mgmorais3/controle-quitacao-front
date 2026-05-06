
interface ButtonFormConfirmProps {
    label: string;
}

export default function ButtonFormConfirm({ label }: ButtonFormConfirmProps) {
  return (
    <button
      type="submit"
      className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
    >
      {label}
    </button>
  );
}