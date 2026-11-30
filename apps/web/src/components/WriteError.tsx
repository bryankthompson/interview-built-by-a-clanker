// Shows why a write (add, update, remove) failed, instead of silently doing nothing.
export function WriteError({ error }: { error: Error | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="text-red-600 text-sm mb-4">
      {error.message}
    </p>
  );
}
