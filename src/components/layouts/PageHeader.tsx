import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Building2, ChevronDown } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { Button } from "../ui/Button";

type PageHeaderProps = {
  title: string;
  actions?: ReactNode;
};

export function PageHeader({ title, actions }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <IconButton label="Back" onClick={() => navigate(-1)}>
          <ArrowLeft className="size-5" />
        </IconButton>
        <h1 className="text-4xl font-light tracking-tight">{title}</h1>
        <Button variant="secondary">
          <Building2 className="size-4" />
          Aurora Tower
          <ChevronDown className="size-4 text-muted" />
        </Button>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}