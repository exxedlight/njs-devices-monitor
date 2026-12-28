import pool from "@/lib/db-pool";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(_: NextRequest) {
    try {
        //  Drops only history or replacements
        await pool.query(`
            DELETE dir1 FROM DevicesInRooms dir1
            LEFT JOIN (
                SELECT deviceId, MAX(timestamp) as max_ts
                FROM DevicesInRooms
                GROUP BY deviceId
            ) dir2 ON dir1.deviceId = dir2.deviceId AND dir1.timestamp = dir2.max_ts
            WHERE dir2.max_ts IS NULL
        `);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}