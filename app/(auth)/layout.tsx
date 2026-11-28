export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <div className="min-h-screen bg-gray-50">{children}</div>;
}
