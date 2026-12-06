// Re-mounts on every navigation, giving hub ↔ product pages a soft fade-in.
// Pure CSS (see .page-enter) so it never delays first paint or LCP.
export default function Template({ children }: { children: React.ReactNode }) {
  return <main className="page-enter">{children}</main>;
}
