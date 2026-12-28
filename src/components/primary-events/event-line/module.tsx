"use client";
import { Event } from "@/types/db-schema";
import "./style.css";
import { levelText } from "@/types/enums";
import { useState } from "react";

const EventLine = (props: Event) => {

    const [maximized, setMaximized] = useState(false);

    return (
        <div className="event-line flex row al-start j-sb" onClick={_ => setMaximized(!maximized)}>

            <label className={`status ${levelText[props.level].toLowerCase()}`}>[{levelText[props.level]}]</label>
            <label className="device">{!props.deviceName || props.deviceName.length < 1 ? "-" : props.deviceName}</label>

            {maximized ? (<textarea readOnly value={props.msg}></textarea>) : (<label className="msg">{props.msg}</label>)}
            

            <label className="datetime">{props.timestamp}</label>

        </div>
    )
}

export default EventLine;