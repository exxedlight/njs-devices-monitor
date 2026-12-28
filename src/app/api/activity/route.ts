import pool from "@/lib/db-pool";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {

        const deviceId = req.nextUrl.searchParams.get("deviceId");

        const [activities] = await pool.query(
            `SELECT a.start, a.end, 
            -- Session time = (end-start)
            CASE 
                WHEN end IS NOT NULL THEN TIMEDIFF(end, start)
                ELSE TIMEDIFF(NOW(), start)
            END as sessionTime
            FROM Activities a
            WHERE a.deviceId = ?
            ORDER BY a.end DESC`,
            [deviceId]
        )

        return NextResponse.json(activities)

    } catch(error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}