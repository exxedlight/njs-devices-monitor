import pool from "@/lib/db-pool";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_ : NextRequest) {
    try {

        const [types] = await pool.query(
            `SELECT * FROM DeviceTypes`
        )
        return NextResponse.json(types);
    } catch(error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}