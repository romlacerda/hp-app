type Props = {
  label: string;
  value: string;
  icon: React.ReactNode;
};

export const CharacterInfo = ({ label, value, icon }: Props) => {
  return (
    <div className="bg-white/60 rounded-lg p-3">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        {icon}
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
};
