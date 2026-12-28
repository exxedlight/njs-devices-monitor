import pool from "@/lib/db-pool";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, {params} : {params: {deviceId: string}}) {
    try {

        const { deviceId } = await params;

        const [replacements] = await pool.query(
            `SELECT dir.*, r.name as roomName
            FROM DevicesInRooms dir
            INNER JOIN Rooms r ON r.id = dir.roomId
            WHERE deviceId = ?
            ORDER BY dir.timestamp DESC`,
            [deviceId]
        )

        return NextResponse.json(replacements);

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}