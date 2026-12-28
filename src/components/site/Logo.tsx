import { GiftMark } from "./GiftMark";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex select-none items-center gap-2.5 ${className}`}>
      <GiftMark className="h-10 w-auto shrink-0" />
      <span className="font-display text-[1.4rem] font-semibold leading-none tracking-[-0.02em]">
        <span className="text-graphite">Memento</span>
        <span className="text-terracotta">Lane</span>
      </span>
    </span>
  );
}
