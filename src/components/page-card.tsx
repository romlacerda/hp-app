import { Link } from "@tanstack/react-router";
import { Card } from "./card";

type Props = {
  to: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  search?: Record<string, string>;
};

export const PageCard = ({ to, title, description, icon, search }: Props) => {
  return (
    <Link to={to} search={search}>
      <Card className="border-slate-100 border text-left !bg-slate-50/25 cursor-pointer hover:bg-slate-100/50 transition-colors">
        <div className="flex flex-col gap-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-x-2">
            {icon} {title}
          </h2>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>
      </Card>
    </Link>
  );
};
