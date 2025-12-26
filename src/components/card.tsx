type Props = {
  children: React.ReactNode;
  className?: string;
};

export const Card = ({ children, className }: Props) => {
  return (
    <div className={`bg-white shadow-sm p-6 rounded-md ${className}`}>
      {children}
    </div>
  );
};
