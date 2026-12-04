export function AdminSearchForm({
  placeholder = "جستجو...",
  defaultValue = "",
}: {
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <form className="flex flex-wrap gap-2" method="get">
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="field max-w-xs"
      />
      <button type="submit" className="btn btn-secondary">
        جستجو
      </button>
    </form>
  );
}
