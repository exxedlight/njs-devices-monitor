import pool from "@/lib/db-pool";
import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {

        const { deviceId, level, message } = await req.json();

        await pool.query(
            `INSERT INTO Events (id, deviceId, level, msg, timestamp) VALUES
            (?, ?, ?, ?, NOW())`,
            [randomUUID(), deviceId, level, message]
        );

        return NextResponse.json({ success: true });

    } catch(error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    try{
        const level = req.nextUrl.searchParams.get('level') // 'up' | 'down' | null
        const time = req.nextUrl.searchParams.get('time')   // 'up' | 'down' | null

        let orderBy = 'e.timestamp DESC, e.level ASC'

        if (level === 'up') orderBy = 'e.level ASC'
        else if (level === 'down') orderBy = 'e.level DESC'
        else if (time === 'up') orderBy = 'e.timestamp ASC'
        else if (time === 'down') orderBy = 'e.timestamp DESC'

        const [events] = await pool.query(
            `SELECT e.*, d.name as deviceName
            FROM Events e
            INNER JOIN Devices d on d.id = e.deviceId
            order by ${orderBy}`
        )


        return NextResponse.json(events);

    } catch(error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {

        const eventId = req.nextUrl.searchParams.get('id')

        await pool.query(
            `DELETE FROM Events WHERE id = ?`, 
            [eventId]
        );

        return NextResponse.json({ success: true });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}