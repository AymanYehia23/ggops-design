export interface StatusPillProps {
  /** active = session/shift healthy · live = timed/in-progress (Amber) · attention = needs action · offline = inactive/disconnected */
  status: "active" | "live" | "attention" | "offline";
  label: string;
}
