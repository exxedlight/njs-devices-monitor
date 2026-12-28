import pool from "@/lib/db-pool";
import { DeviceInRoom } from "@/types/db-schema";
import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest) {
    try {
        const [devices] = await pool.query(
            `SELECT d.*, a.source_ip, r.name AS roomName, r.id as roomId
            FROM Devices d

            -- Last activity --
            LEFT JOIN (
                SELECT deviceId, source_ip, start
                FROM Activities
                WHERE (deviceId, start) IN (
                    SELECT deviceId, MAX(start)
                    FROM Activities
                    GROUP BY deviceId
                )
            ) a ON a.deviceId = d.id

            -- Current room (newest by timestamp)
            LEFT JOIN (
                SELECT dir1.deviceId, r.name, r.id
                FROM DevicesInRooms dir1
                INNER JOIN Rooms r ON r.id = dir1.roomId
                WHERE dir1.timestamp = (
                    SELECT MAX(dir2.timestamp)
                    FROM DevicesInRooms dir2
                    WHERE dir2.deviceId = dir1.deviceId
                )
            ) r ON r.deviceId = d.id

            ORDER BY d.online DESC, d.last_heartbeat DESC;`
        )

        return NextResponse.json(devices)

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}

export async function PUT(req: NextRequest) {
    try {
        const { deviceId, deviceName, roomId } = await req.json()

        // UPDATE NAME
        await pool.query(
            `UPDATE Devices SET name = ? WHERE id = ?`,
            [deviceName, deviceId]
        )

        // FIND DEVICE`s CURRENT ROOM
        const [lastRooms]: any = await pool.query(
            `SELECT * FROM DevicesInRooms 
            WHERE deviceId = ? 
            ORDER BY timestamp DESC 
            LIMIT 1`,
            [deviceId]
        )

        const lastRoom = lastRooms[0]

        // IF THIS ROOM = NOTHING TO DO
        if (lastRoom && lastRoom.roomId == roomId) {
            return NextResponse.json({ success: true })
        }

        // NEW DEVICE-ROOM DB RECORD
        await pool.query(
            `INSERT INTO DevicesInRooms (id, deviceId, roomId, timestamp) 
       VALUES (?, ?, ?, NOW())`,
            [randomUUID(), deviceId, roomId]
        )

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}