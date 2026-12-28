export interface DeviceFilter{
    onlineShown: boolean;
    offlineShown: boolean;
    roomId: number | null;
    shownTypes: number[];
}

export interface EventOrder{
    level: boolean | null;
    time: boolean | null;
}

export interface EventFilter{
    infoShown: boolean;
    warningShown: boolean;
    criticalShown: boolean;
}