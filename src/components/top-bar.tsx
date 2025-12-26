export const TopBar = ({ color }: { color?: string }) => {
  return (
    <nav className={`flex justify-between items-center p-4 ${color}`}>
      <h1 className="text-2xl font-semibold gap-x-4 text-white">
        <span className="text-2xl">⚡</span>
        Harry Potter Explorer
      </h1>
    </nav>
  );
};
