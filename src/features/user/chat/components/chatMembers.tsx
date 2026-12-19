
import { Users, X } from "lucide-react";
import type { ChatMember } from "../types/chat.types";

type ChatMembersProps = {
  members: ChatMember[];
  isOpen: boolean;
  onClose: () => void;
};

function getInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map(
    (part) => part[0],
  ).join("");
}

export default function ChatMembers({
  members,
  isOpen,
  onClose,
}: ChatMembersProps) {
  const onlineCount = members.filter(
    (member) => member.isOnline,
  ).length;

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="بستن فهرست اعضا"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 right-0 z-50 flex w-[290px] flex-col
          border-l border-border bg-card transition-transform
          duration-200 lg:static lg:z-auto lg:w-[270px]
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="flex items-center gap-2">
            <Users size={19} className="text-primary" />

            <h2 className="text-sm font-bold text-foreground">
              اعضای اتاق
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-card-secondary lg:hidden"
            aria-label="بستن"
          >
            <X size={18} />
          </button>
        </div>

        <div className="border-b border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            {members.length} عضو · {onlineCount} نفر آنلاین
          </p>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto p-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-card-secondary"
            >
              <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-primary/10 text-xs font-bold text-primary">
                {member.avatarUrl ? (
                  <img
                    src={member.avatarUrl}
                    alt={member.fullName}
                    className="size-full object-cover"
                  />
                ) : (
                  getInitials(member.fullName)
                )}

                <span
                  className={`absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-card ${
                    member.isOnline
                      ? "bg-emerald-500"
                      : "bg-gray-400"
                  }`}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground">
                  {member.fullName}
                </p>

                <p className="mt-1 text-[10px] text-muted-foreground">
                  {member.isOnline ? "آنلاین" : "آفلاین"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
