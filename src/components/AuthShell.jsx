// centered card used by the login and signup pages
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-5 text-center">
          <div className="flex items-center justify-center gap-2 text-2xl font-bold">
            <img src="/logo.png" alt="StoreRating" className="h-6 w-6" />
           
            StoreRating
          </div>
          <h1 className="mt-4 text-lg font-semibold">{title}</h1>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">{children}</div>
        <p className="mt-4 text-center text-sm text-muted">{footer}</p>
      </div>
    </div>
  );
}