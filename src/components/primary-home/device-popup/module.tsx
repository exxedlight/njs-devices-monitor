import { Activity, Device, Room } from "@/types/db-schema";
import "./style.css";
import { useEffect, useState } from "react";
import { DeviceType, DeviceTypeIconName } from "@/types/enums";
import { formatDateTime, formatTimeToHMS } from "@/lib/date-format";

interface DevicePopUpProps{
    device: Device;
    rooms: Room[];
    onClose: () => void;
}

const DevicePopUp = (props: DevicePopUpProps) => {

    const [roomId, setRoomId] = useState<number | undefined>(undefined);
    const [deviceName, setDeviceName] = useState<string>("");

    const [activities, setActivities] = useState<Activity[]>();

    const fetchActivities = async () => {
        await fetch(`/api/activity?deviceId=${props.device.id}`, {
            method: "GET"
        })
        .then(r => r.json())
        .then(data => setActivities(data));
    }

    useEffect(() => {
        setDeviceName(props.device.name);
        setRoomId(props.device.roomId ?? undefined);
        fetchActivities();
    }, [props.device.id]);


    const submitChanges = async () => {
        await fetch('/api/devices', {
            method: "PUT",
            body: JSON.stringify({
                deviceId: props.device.id,
                deviceName: deviceName,
                roomId: (!roomId || roomId < 0) ? null : roomId
            })
        })
    }


    return (
        <div className="device-pop-up">
            
            <button className="close" onClick={props.onClose}>✖</button>

            <div className="icon-status flex row j-sb al-start">
                <img src={`/devices/${DeviceTypeIconName[props.device.typeid as DeviceType]}`}/>

                <div className="inf flex col al-start">
                    <label style={{color: props.device.name.length > 0 ? "inherit" : "#ffffff77"}}>{props.device.name.length > 0 ? props.device.name : "Untitled"}</label>
                    <label>{props.device.online ? "Online" : "Offline"}</label>
                    <label>IP: {props.device.source_ip ?? "null"}</label>
                    <label>Assigned room: {props.device.roomName ?? "-"}</label>
                    <label className="id" style={{justifySelf: "flex-end"}}>id: {props.device.id}</label>
                </div>
                
            </div>

            <div className="settings flex col al-start j-start">

                <div className="conf-row flex row al-center j-sb">
                    <label>Name</label>
                    <input type="text" value={deviceName} placeholder={props.device.name} onChange={(e) => setDeviceName(e.target.value)}/>
                </div>

                <div className="conf-row flex row al-center j-sb">
                    <label>Room assign</label>
                    <select value={roomId} onChange={e => setRoomId(Number(e.target.value))}>
                        <option value={-1}>No room assigned</option>
                        {props.rooms.map((room, i) => (
                            <option key={room.id} value={room.id}>{room.name}</option>
                        ))}
                    </select>
                </div>

                <button className="ok" onClick={submitChanges}>Ok</button>

            </div>

            <div className="activity-history flex col al-center j-start">
                
                {activities && activities.length > 0 && activities.map((a, i) => (
                    <div className="history-row flex row al-center j-sb" key={i}>
                        <label>{formatDateTime(a.start)} - {formatDateTime(a.end)}</label>
                        <label>{formatTimeToHMS(a.sessionTime!)}</label>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default DevicePopUp;