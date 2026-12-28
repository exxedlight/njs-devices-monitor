import { SetStateAction } from "react";
import "./style.css"
import { Device } from "@/types/db-schema";

interface DeviceCardProps{
    headerText: string;
    deviceType: string;
    deviceIcon: string;
    isOnline: boolean;
    IP: string;
    Location: string;
    LastActivity: string;
    shown: boolean;
    onClick: () => void;
}

const DeviceCard = (props : DeviceCardProps) => {
    return (
        <div className="device-card flex col al-center" style={{display: props.shown ? "flex" : "none"}} onClick={props.onClick}>

          <h4 className="card-header sansation-bold" style={{color: props.headerText === "Untitled" ? "#00000066" : "initial"}}>{props.headerText}</h4>
          <div className="card-body flex row al-start">

            <img className="icon flex col al-center" src={`/devices/${props.deviceIcon}`} />
            <div className="info flex col al-start">
              <div className="info-row online-row flex row j-sb">
                <label className="sansation-bold">{props.isOnline ? "On" : "Off"}line</label>
                <span style={{
                    color: props.isOnline ? "green" : "gray"
                }}>◉</span>
              </div>
              <div className="info-row flex row j-sb">
                <label>IP:</label>
                <span>{props.IP}</span>
              </div>
              <div className="info-row flex row j-sb">
                <label>Room:</label>
                <span>{props.Location}</span>
              </div>
              <div className="info-row active flex row al-center j-sb">
                <label>Activ:</label>
                <span>{props.isOnline ? "Now" : props.LastActivity}</span>
              </div>
            </div>

          </div>

        </div>
    )
}

export default DeviceCard;