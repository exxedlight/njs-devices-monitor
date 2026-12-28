import React, { SetStateAction, useEffect, useState } from "react";
import "./style.css";
import { DeviceInRoom } from "@/types/db-schema";
import { formatDateTime } from "@/lib/date-format";

export interface ReplacementPanelProps {
    setShown: React.Dispatch<SetStateAction<boolean>>;
    deviceId: string;
}

const ReplacementPanel = (props: ReplacementPanelProps) => {

    const [replacements, setReplacements] = useState<DeviceInRoom[]>();

    const fetchData = async () => {
        await fetch(`/api/rooms/replacements/${props.deviceId}`, {method: "GET"})
        .then(r => r.json())
        .then(data => setReplacements(data));
    }

    useEffect(() => {
        fetchData();
    }, [props.deviceId]);

    return (
        <div className="replacements">
            <button className="close" onClick={() => props.setShown(false)}>✖</button>

            <h2>Replacements story</h2>

            <div className="history flex col al-center j-start">

                {replacements && replacements.length > 0 && replacements.map((r, i) => (
                    <div className="history-row flex row al-center j-sb">
                        <label>{formatDateTime(r.timestamp)}</label>
                        <label>{r.roomName}</label>
                    </div>
                ))}

            </div>

        </div>
    )
}
export default ReplacementPanel;