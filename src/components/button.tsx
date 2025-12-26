export const Button = ({ children, className, onClick }: Props) => {
  return (
    <button
      className={`cursor-pointer flex items-center gap-2 mx-auto px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 font-medium text-sm transition-all ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
