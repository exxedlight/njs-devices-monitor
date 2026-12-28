import { EventLevel, UserRole } from "./enums";


export interface Event {
    id: string;
    deviceId: string;
    level: EventLevel;
    msg: string;
    timestamp: string;

    deviceName: string | null;
}

export interface Activity {
    id: string;
    deviceId: string;
    source_ip: string;
    start: string;
    end: string;

    sessionTime: string | null;
}

export interface User {
    id: number;
    username: string;
    password: string;
    role: UserRole;
}

export interface Device {
    id: string;
    typeid: number;
    name: string;
    online: boolean;
    last_heartbeat: string;

    //  ~ Optional fields (used for extended DB requests)
    source_ip: string | null;
    roomName: string | null;
    roomId: number | null;
}

export interface DeviceType{
    id: number;
    name: string;
}

export interface Room{
    id: number;
    name: string;
}

export interface DeviceInRoom{
    id: string;
    deviceId: string;
    roomId: number;
    timestamp: string;
    
    roomName: string | null;
}