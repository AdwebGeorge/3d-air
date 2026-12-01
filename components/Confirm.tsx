import { unverified, type UnverifiedKey } from "@/lib/site";

/**
 * Small visible tag for anything the owners have not verified yet.
 * Hover (or long-press) shows the exact question to ask. Every key is listed in the README.
 */
export default function Confirm({ item, className = "" }: { item: UnverifiedKey; className?: string }) {
  return (
    <span className={`confirm-tag ${className}`} title={unverified[item].ask}>
      Confirm
    </span>
  );
}
