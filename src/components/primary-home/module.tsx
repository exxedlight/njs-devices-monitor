import { useEffect, useState } from "react";
import DeviceCard from "./device-card/module";
import HomeFilter from "./home-filter/module";
import "./style.css";
import { Device, Room } from "@/types/db-schema";
import { DeviceType, DeviceTypeIconName, DeviceTypeName } from "@/types/enums";
import { DeviceType as DeviceTypeDb } from "@/types/db-schema";
import { formatDateTime } from "@/lib/date-format";
import { DeviceFilter } from "@/types/client-props";
import DevicePopUp from "./device-popup/module";
import ReplacementPanel from "./replacement-panel/module";

const PrimaryHome = () => {

    const [devices, setDevices] = useState<Device[]>();
    const [rooms, setRooms] = useState<Room[]>();
    const [types, setTypes] = useState<DeviceTypeDb[]>();

    const [selectedDevice, setSelectedDevice] = useState<Device | undefined>(undefined);
    const [replaementsVisible, setReplacementsVisible] = useState(false);

    const [filter, setFilter] = useState<DeviceFilter>({
        onlineShown: true,
        offlineShown: true,
        roomId: null,
        shownTypes: []
    })

    const UpdateDevices = async () => {
        fetch('/api/devices', {
            method: 'GET',
            headers: { "Content-Type": "application/json" },
            cache: 'no-store'
        })
        .then(r => r.json())
        .then(data => setDevices(data))
    }
    const FetchRooms = async () => {
        fetch('/api/rooms', {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        })
        .then(r => r.json())
        .then(data => setRooms(data))
    }
    const fetchTypes = async () => {
        const res = await fetch(`/api/types`, { method: "GET" })
        const data = await res.json()
        setTypes(data)
        setFilter(prev => ({ ...prev, shownTypes: data.map((t: DeviceTypeDb) => t.id) }))
    }

    //  On component mount
    useEffect(() => {
        //  Data load
        UpdateDevices();
        FetchRooms();
        fetchTypes();

        // GET /api/devices every 1s
        const interval = setInterval(UpdateDevices, 1000)
        //  On demount
        return () => clearInterval(interval)
    }, []);

    return (
        <>
            {rooms && types && (
                <HomeFilter filter={filter} setFilter={setFilter} rooms={rooms} types={types} />
            )}

            {rooms && rooms.length > 0 && selectedDevice && (
                <DevicePopUp
                    device={selectedDevice}
                    rooms={rooms!}
                    onClose={() => setSelectedDevice(undefined)}
                />
            )}
            {selectedDevice && replaementsVisible && (
                <ReplacementPanel
                    deviceId={selectedDevice.id}
                    setShown={setReplacementsVisible}
                    />
            )}

            <div className="devices-container flex row j-sa al-start">

                {devices && devices.length > 0 && devices.map((d, i) => (
                    <DeviceCard
                        shown={
                            (d.online && filter.onlineShown || !d.online && filter.offlineShown) && 
                            (d.roomId == filter.roomId || filter.roomId == null) &&
                            filter.shownTypes.includes(d.typeid)
                        }
                        headerText={d.name.length > 0 ? d.name : "Untitled"}
                        deviceType={DeviceTypeName[d.typeid as DeviceType]}
                        deviceIcon={DeviceTypeIconName[d.typeid as DeviceType]}
                        isOnline={d.online}
                        IP={d.source_ip ?? "null"}
                        Location={d.roomName ?? "-"}
                        LastActivity={formatDateTime(d.last_heartbeat)}
                        key={d.id}
                        onClick={() => { setSelectedDevice(d); setReplacementsVisible(true); }}
                    />
                ))}

            </div>
        </>
    )
}

export default PrimaryHome;