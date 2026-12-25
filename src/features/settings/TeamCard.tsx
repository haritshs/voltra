import { ChevronDown, Plus } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { cn } from "../../lib/cn";
import { members, roles } from "../../data/settings";
import type { Role, SettingsForm } from "../../types/energy";
import type { FieldChange } from "./validation";

export function TeamCard({ form, onChange }: { form: SettingsForm; onChange: FieldChange }) {
  return (
    <Card id="team-roles" className="scroll-mt-6 pt-6.5 pb-4.5">
      <CardHeader
        title="Team & roles"
        subtitle={`${members.length} members · roles control who can switch devices`}
        action={
          <Button variant="secondary" className="h-9 gap-1.5 border-[#dde0e5] px-3.5 text-[12.5px] font-normal">
            <Plus className="size-3.25" strokeWidth={2} />
            Invite
          </Button>
        }
      />

      <ul className="flex flex-col pt-3">
        {members.map((member) => {
          const role = form.roles[member.id];
          return (
            <li key={member.id} className="flex h-14.25 items-center gap-3 border-b border-[#eef0f3] last:border-b-0">
              <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-135 text-[12px] font-medium", member.gradient)}>
                {member.initials}
              </span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-[13.5px]">{member.name}</span>
                <span className="text-[11.5px] text-muted">{member.email}</span>
              </span>
              {member.isYou && <span className="rounded-full bg-[#f1f2f5] px-2 py-0.5 text-[11px] text-secondary">You</span>}
              <span className="relative">
                <select
                  aria-label={`Role for ${member.name}`}
                  value={role}
                  disabled={member.isYou}
                  onChange={(e) => onChange("roles", { ...form.roles, [member.id]: e.target.value as Role })}
                  className={cn(
                    "h-7.25 cursor-pointer appearance-none rounded-full pr-7 pl-3 text-[12px] outline-none disabled:cursor-not-allowed",
                    role === "Admin" ? "bg-ink text-white" : "bg-subtle hover:bg-[#eef0f3]",
                  )}
                >
                  {roles.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown
                  className={cn("pointer-events-none absolute top-1/2 right-2.5 size-2.75 -translate-y-1/2", role === "Admin" ? "text-white" : "text-muted")}
                  strokeWidth={2}
                />
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}