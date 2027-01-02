import { getTableColumns, inArray, sql, type Column, type SQL, type Table } from "drizzle-orm";
import type { Executor } from "./helpers";
import db from "..";

export type BatchPatch<TData extends Record<string, unknown>> = {
    id: string;
    data: Partial<TData>;
};

export async function batchUpdate<
    TTable extends Table,
    TData extends Record<string, unknown>
>(
    table: TTable,
    idColumn: Column,
    items: BatchPatch<TData>[],
    exec: Executor = db
) {
    if(!items.length) return;

    const columns = getTableColumns(table) as Record<string, Column>;
    const keys = new Set<string>();

    for(const item of items) {
        for(const [key, value] of Object.entries(item.data)) {
            if(value !== undefined && key in columns) {
                keys.add(key);
            }
        }
    }

    if(!keys.size) return;

    const set: Record<string, SQL> = {};

    for(const key of keys) {
        const col = columns[key];
        const whens = items
            .filter((item) => item.data[key] !== undefined)
            .map((item) => sql`when ${idColumn} = ${item.id} then ${item.data[key]}`);

        set[key] = sql`case ${sql.join(whens, sql` `)} else ${col} end`;
    }

    await exec
        .update(table)
        .set(set as any)
        .where(inArray(idColumn, items.map((i) => i.id)));
}