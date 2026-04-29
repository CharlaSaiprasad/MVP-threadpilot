import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import {
  createRecord,
  deleteRecord,
  getAll,
  updateRecord,
  type TableName,
} from "@/services/db";
import { cn } from "@/lib/utils";

/**
 * Per-table editor schema. Lists which fields the form should expose, plus a
 * `searchColumn` used for the search box. `user_id` is auto-populated from the
 * signed-in user where applicable.
 */
const TABLE_SCHEMAS: Record<
  string,
  {
    label: string;
    searchColumn: string;
    fields: Array<{
      name: string;
      label: string;
      type: "text" | "email" | "date" | "checkbox" | "textarea";
      required?: boolean;
    }>;
    /** Columns to show in the list view. */
    columns: string[];
    /** Whether rows are scoped to the current user (sets user_id on insert). */
    userScoped: boolean;
  }
> = {
  signups: {
    label: "Signups",
    searchColumn: "email",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
    ],
    columns: ["name", "email", "created_at"],
    userScoped: false,
  },
  threads: {
    label: "Threads",
    searchColumn: "subject",
    fields: [
      { name: "subject", label: "Subject", type: "text", required: true },
      { name: "sender", label: "Sender", type: "email" },
      { name: "snippet", label: "Snippet", type: "textarea" },
      { name: "status", label: "Status", type: "text" },
    ],
    columns: ["subject", "sender", "status", "created_at"],
    userScoped: true,
  },
  actions: {
    label: "Actions",
    searchColumn: "label",
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "due_date", label: "Due date", type: "date" },
      { name: "completed", label: "Completed", type: "checkbox" },
    ],
    columns: ["label", "due_date", "completed", "created_at"],
    userScoped: true,
  },
  profiles: {
    label: "Profiles",
    searchColumn: "display_name",
    fields: [
      { name: "display_name", label: "Display name", type: "text" },
      { name: "avatar_url", label: "Avatar URL", type: "text" },
    ],
    columns: ["display_name", "avatar_url", "created_at"],
    userScoped: false,
  },
};

type SchemaKey = keyof typeof TABLE_SCHEMAS;
const TABLES = Object.keys(TABLE_SCHEMAS) as SchemaKey[];
const PAGE_SIZE = 10;

const formatCell = (val: unknown) => {
  if (val === null || val === undefined || val === "") return "—";
  if (typeof val === "boolean") return val ? "✓" : "—";
  if (typeof val === "string" && /^\d{4}-\d{2}-\d{2}T/.test(val)) {
    return new Date(val).toLocaleString();
  }
  return String(val);
};

const Admin = () => {
  const { user, signOut } = useAuth();
  const [active, setActive] = useState<SchemaKey>("threads");
  const [rows, setRows] = useState<Array<Record<string, unknown>>>([]);
  const [count, setCount] = useState<number | null>(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const schema = TABLE_SCHEMAS[active];

  const load = useMemo(
    () => async () => {
      setLoading(true);
      try {
        const result = await getAll(active as TableName, {
          page,
          pageSize: PAGE_SIZE,
          search: search.trim() ? { column: schema.searchColumn, query: search } : undefined,
          orderBy: { column: "created_at", ascending: false },
        });
        setRows(result.data as Array<Record<string, unknown>>);
        setCount(result.count);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load";
        toast({ title: "Load failed", description: message, variant: "destructive" });
        setRows([]);
        setCount(0);
      } finally {
        setLoading(false);
      }
    },
    [active, page, search, schema.searchColumn]
  );

  useEffect(() => {
    load();
  }, [load]);

  const onSwitchTable = (t: SchemaKey) => {
    setActive(t);
    setPage(1);
    setSearch("");
  };

  const totalPages = count ? Math.max(1, Math.ceil(count / PAGE_SIZE)) : 1;

  const handleSubmit = async (payload: Record<string, unknown>) => {
    try {
      if (editing?.id) {
        await updateRecord(active as TableName, String(editing.id), payload);
        toast({ title: "Saved." });
      } else {
        const insertPayload = schema.userScoped && user
          ? { ...payload, user_id: user.id }
          : payload;
        await createRecord(active as TableName, insertPayload);
        toast({ title: "Created." });
      }
      setEditing(null);
      setCreating(false);
      load();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Save failed";
      toast({ title: "Save failed", description: message, variant: "destructive" });
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteRecord(active as TableName, deleteId);
      toast({ title: "Deleted." });
      setDeleteId(null);
      load();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Delete failed";
      toast({ title: "Delete failed", description: message, variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/"><Logo /></Link>
            <span className="hidden text-xs font-mono uppercase tracking-wider text-muted-foreground md:inline">
              Admin · Multi-table CRUD
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link to="/dashboard" className="text-muted-foreground hover:text-foreground">Dashboard</Link>
            <span className="text-muted-foreground">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={signOut}>Sign out</Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {TABLES.map((t) => (
            <button
              key={t}
              onClick={() => onSwitchTable(t)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-smooth",
                active === t
                  ? "border-brand bg-brand/10 text-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              {TABLE_SCHEMAS[t].label}
            </button>
          ))}
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={`Search by ${schema.searchColumn}…`}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} /> Refresh
          </Button>
          <Button variant="brand" size="sm" onClick={() => setCreating(true)}>
            <Plus className="h-4 w-4" /> New {schema.label.replace(/s$/, "")}
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-left text-xs font-mono uppercase tracking-wider text-muted-foreground">
                <tr>
                  {schema.columns.map((c) => (
                    <th key={c} className="px-4 py-3">{c}</th>
                  ))}
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading && rows.length === 0 ? (
                  <tr><td colSpan={schema.columns.length + 1} className="p-8 text-center text-muted-foreground">Loading…</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td colSpan={schema.columns.length + 1} className="p-8 text-center text-muted-foreground">No records yet.</td></tr>
                ) : (
                  rows.map((row) => (
                    <tr key={String(row.id)} className="transition-smooth hover:bg-muted/30">
                      {schema.columns.map((c) => (
                        <td key={c} className="max-w-xs truncate px-4 py-3">{formatCell(row[c])}</td>
                      ))}
                      <td className="px-4 py-3 text-right">
                        <Button variant="ghost" size="icon" onClick={() => setEditing(row)} aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => setDeleteId(String(row.id))} aria-label="Delete">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm text-muted-foreground">
            <div>{count ?? 0} total · page {page} of {totalPages}</div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="h-4 w-4" /> Prev
              </Button>
              <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      <RecordDialog
        open={creating || !!editing}
        onClose={() => { setCreating(false); setEditing(null); }}
        title={editing ? `Edit ${schema.label.replace(/s$/, "")}` : `New ${schema.label.replace(/s$/, "")}`}
        fields={schema.fields}
        initial={editing ?? {}}
        onSubmit={handleSubmit}
      />

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete record?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

const RecordDialog = ({
  open,
  onClose,
  title,
  fields,
  initial,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: Array<{ name: string; label: string; type: string; required?: boolean }>;
  initial: Record<string, unknown>;
  onSubmit: (payload: Record<string, unknown>) => void;
}) => {
  const [values, setValues] = useState<Record<string, unknown>>(initial);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setValues(initial);
  }, [initial, open]);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload: Record<string, unknown> = {};
    for (const f of fields) {
      const v = values[f.name];
      if (f.required && (v === undefined || v === null || v === "")) {
        toast({ title: `${f.label} is required`, variant: "destructive" });
        setSubmitting(false);
        return;
      }
      if (v !== undefined && v !== "") payload[f.name] = v;
    }
    await onSubmit(payload);
    setSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Fill the fields below and save.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handle} className="space-y-3">
          {fields.map((f) => (
            <div key={f.name} className="space-y-1.5">
              <Label htmlFor={f.name}>
                {f.label}{f.required && <span className="text-destructive"> *</span>}
              </Label>
              {f.type === "textarea" ? (
                <textarea
                  id={f.name}
                  value={String(values[f.name] ?? "")}
                  onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              ) : f.type === "checkbox" ? (
                <input
                  id={f.name}
                  type="checkbox"
                  checked={!!values[f.name]}
                  onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.checked }))}
                  className="h-4 w-4 accent-brand"
                />
              ) : (
                <Input
                  id={f.name}
                  type={f.type}
                  value={String(values[f.name] ?? "")}
                  onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                />
              )}
            </div>
          ))}
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="brand" disabled={submitting}>
              {submitting ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Admin;
