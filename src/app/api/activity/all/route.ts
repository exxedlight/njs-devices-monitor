import pool from "@/lib/db-pool";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(_: NextRequest) {
    await pool.query(
        `DELETE * FROM Activities`
    );
    return NextResponse.json({ success: true });
}