import { goToAppSignIn } from "@/lib/appAuth";

interface MemberSignInLinkProps {
  /** Short attribution label identifying the source placement. */
  content: string;
  compact?: boolean;
}

/** A quiet escape hatch for returning members beside acquisition controls. */
export default function MemberSignInLink({ content, compact = false }: MemberSignInLinkProps) {
  return (
    <p className={`member-signin${compact ? " member-signin--compact" : ""}`}>
      Already a member?{" "}
      <button type="button" onClick={() => goToAppSignIn(content)}>
        Sign in
      </button>
    </p>
  );
}
