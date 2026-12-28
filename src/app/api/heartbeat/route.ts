// app/api/heartbeat/route.ts
import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db-pool'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest) {
    try {
        const { deviceId, deviceType, sourceIp } = await req.json()

        // 1. TRYING FIND DEVICE BY id ( Devices.id = deviceId from Request )
        const [devices]: any = await pool.query(
            'SELECT * FROM Devices WHERE id = ?',
            [deviceId]
        )

        // 2.1. IF NEW DEVICE => SING UP
        if (devices.length === 0) {
            await pool.query(
                `INSERT INTO Devices (id, typeid, name, online, last_heartbeat) VALUES 
                (?, ?, "", true, NOW())`,
                [deviceId, deviceType]
            )
        }
        // 2.2. DEVICE EXISTED => SET ONLINE
        else {
            await pool.query(
                'UPDATE Devices SET online = true, last_heartbeat = NOW() WHERE id = ?',
                [deviceId]
            )
        }

        // 3. CHECK LAST ACTIVITY (Activities.end = NULL => activity still open)
        const [activities]: any = await pool.query(
            `SELECT * FROM Activities 
            WHERE deviceId = ? 
            ORDER BY start DESC LIMIT 1`,
            [deviceId]
        )

        // 3.1. NO ACTIVITY RECORDS or LAST ACTIVE CLOSED (end != NULL => create new Activity)
        if (activities.length === 0 || activities[0].end) {
            await pool.query(
                `INSERT INTO Activities (id, deviceId, source_ip, start, end) VALUES 
                (?, ?, ?, NOW(), NULL)`,
                [randomUUID(), deviceId, sourceIp]
            )
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}