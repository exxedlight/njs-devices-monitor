import pool from '@/lib/db-pool'

// Doubles protection
const globalForMonitor = globalThis as unknown as {
    heartbeatMonitor?: { started: boolean }
}

if (!globalForMonitor.heartbeatMonitor) {
    globalForMonitor.heartbeatMonitor = { started: false }
}

export function startHeartbeatMonitor(checkInterval : number) {
    if (globalForMonitor.heartbeatMonitor!.started) return
    globalForMonitor.heartbeatMonitor!.started = true

    //const checkInterval = 30;
    console.log(` Heartbeat monitor started (checks every ${checkInterval}s)`)



    const check = async () => {
        try {
            // Find no heartbeat devices > 30 sec
            const [devices]: any = await pool.query(
                `SELECT id FROM Devices 
                WHERE last_heartbeat < NOW() - INTERVAL ${checkInterval} SECOND`
            )

            if (devices.length === 0) return

            // 1. Makes online=false
            await pool.query(
                'UPDATE Devices SET online = false WHERE id IN (?)',
                [devices.map((d: any) => d.id)]
            )

            // 2. Close activity
            await pool.query(
                `UPDATE Activities 
         SET end = NOW() 
         WHERE deviceId IN (?) AND end IS NULL`,
                [devices.map((d: any) => d.id)]
            )

            console.log(` Offline devices: ${devices.length}`)
        } catch (e) {
            console.error('Monitor error:', e)
        }
    }

    // First run and interval
    check()
    setInterval(check, checkInterval * 1000)
}