import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

/**
 * Generic data-access layer.
 *
 * These helpers are typed against the auto-generated `Database` schema, so
 * `tableName` is autocompleted and request/response shapes stay in sync with
 * Postgres. RLS policies are still enforced — these functions just remove
 * boilerplate.
 */

export type TableName = keyof Database["public"]["Tables"];

export type ListOptions = {
  /** Equality filters: { status: "open", user_id: "..." } */
  filters?: Record<string, unknown>;
  /** Free-text search: { column: "subject", query: "launch" } → ilike %launch% */
  search?: { column: string; query: string };
  /** Order by column. Defaults to created_at desc when present. */
  orderBy?: { column: string; ascending?: boolean };
  /** 1-indexed page. */
  page?: number;
  /** Page size. Default 25, capped at 200 to avoid the 1000-row Supabase limit. */
  pageSize?: number;
  /** Comma-separated column projection. Default "*". */
  select?: string;
};

export type ListResult<T> = {
  data: T[];
  count: number | null;
  page: number;
  pageSize: number;
};

const log = (op: string, table: string, extra?: unknown) => {
  // Lightweight debug logging — easy to grep in the console.
  // eslint-disable-next-line no-console
  console.debug(`[db:${op}] ${table}`, extra ?? "");
};

export async function getAll<T = unknown>(
  table: TableName,
  options: ListOptions = {}
): Promise<ListResult<T>> {
  const {
    filters = {},
    search,
    orderBy,
    page = 1,
    pageSize = 25,
    select = "*",
  } = options;

  const safePageSize = Math.min(Math.max(pageSize, 1), 200);
  const from = (Math.max(page, 1) - 1) * safePageSize;
  const to = from + safePageSize - 1;

  // Cast to any: chaining typed filters across an unknown table name pushes
  // supabase-js's generic depth past TS's limit. RLS still enforces access.
  let query: any = supabase
    .from(table)
    .select(select, { count: "exact" })
    .range(from, to);

  for (const [col, val] of Object.entries(filters)) {
    if (val === undefined || val === null) continue;
    query = query.eq(col, val);
  }

  if (search?.query?.trim()) {
    query = query.ilike(search.column, `%${search.query.trim()}%`);
  }

  if (orderBy) {
    query = query.order(orderBy.column, { ascending: !!orderBy.ascending });
  } else {
    // Best-effort default ordering — silently ignored if the column doesn't exist.
    query = query.order("created_at", { ascending: false });
  }

  log("getAll", table, { filters, search, page, pageSize });
  const { data, error, count } = await query;
  if (error) {
    console.error(`[db:getAll] ${table} failed`, error);
    throw error;
  }
  return { data: (data ?? []) as T[], count, page, pageSize: safePageSize };
}

export async function getById<T = unknown>(
  table: TableName,
  id: string,
  select = "*"
): Promise<T | null> {
  log("getById", table, id);
  const { data, error } = await supabase
    .from(table)
    .select(select)
    .eq("id", id)
    .maybeSingle();
  if (error) {
    console.error(`[db:getById] ${table} failed`, error);
    throw error;
  }
  return (data as T) ?? null;
}

export async function createRecord<T = unknown>(
  table: TableName,
  payload: Record<string, unknown>
): Promise<T> {
  log("createRecord", table, payload);
  const { data, error } = await supabase
    .from(table)
    .insert(payload as never)
    .select()
    .single();
  if (error) {
    console.error(`[db:createRecord] ${table} failed`, error);
    throw error;
  }
  return data as T;
}

export async function updateRecord<T = unknown>(
  table: TableName,
  id: string,
  patch: Record<string, unknown>
): Promise<T> {
  log("updateRecord", table, { id, patch });
  const { data, error } = await supabase
    .from(table)
    .update(patch as never)
    .eq("id", id)
    .select()
    .single();
  if (error) {
    console.error(`[db:updateRecord] ${table} failed`, error);
    throw error;
  }
  return data as T;
}

export async function deleteRecord(table: TableName, id: string): Promise<void> {
  log("deleteRecord", table, id);
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) {
    console.error(`[db:deleteRecord] ${table} failed`, error);
    throw error;
  }
}
