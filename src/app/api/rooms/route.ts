import pool from "@/lib/db-pool";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {

        const { roomName } = await req.json();

        await pool.query(
            `INSERT INTO Rooms (name) VALUES (?)`,
            [roomName]
        );

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(_: NextRequest) {
    try {

        const [rooms] = await pool.query(
            `SELECT * FROM Rooms`
        );

        return NextResponse.json(rooms);

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PUT(req: NextRequest) {
    const { rooms } = await req.json();

    for (const { id, name } of rooms) {
        await pool.query(
            `UPDATE Rooms SET name = ? WHERE id = ?`,
            [name, id]
        );
    }

    return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
    const roomId = req.nextUrl.searchParams.get("roomId");

    await pool.query(
        `DELETE FROM Rooms where id = ?`,
        [roomId]
    );

    return NextResponse.json({ success: true });
}