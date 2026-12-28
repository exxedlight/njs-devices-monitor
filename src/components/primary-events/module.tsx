"use client";
import { EventLevel } from "@/types/enums";
import EventLine from "./event-line/module";
import EventsFilter from "./events-filter/module";
import "./style.css";
import { useEffect, useState } from "react";
import { Event } from "@/types/db-schema";
import { formatDateTime } from "@/lib/date-format";
import { EventFilter, EventOrder } from "@/types/client-props";
import { Truculenta } from "next/font/google";

const PrimaryEvents = () => {

    const [events, setEvents] = useState<Event[]>();
    const [order, setOrder] = useState<EventOrder>({
        level: null,
        time: null
    });
    const [filter, setFilter] = useState<EventFilter>({
        infoShown: true,
        warningShown: true,
        criticalShown: true
    });

    const UpdateEvents = async () => {
        const params = new URLSearchParams()
  
        if (order.level === true) params.set('level', 'up')
        else if (order.level === false) params.set('level', 'down')
        else if (order.time === true) params.set('time', 'up')
        else if (order.time === false) params.set('time', 'down')
    
        const url = `/api/events${params.toString() ? '?' + params.toString() : ''}`
        
        console.log(url);

        await fetch(url, {
            method: 'GET',
            headers: { "Content-Type": "application/json" },
            cache: 'no-store'
        }).then(r => r.json())
        .then(data => setEvents(data));
    }

    useEffect(() => {
        UpdateEvents();
        const interval = setInterval(UpdateEvents, 1000);
        return () => clearInterval(interval);
    }, [order])


    return (
        <>
            <EventsFilter filter={filter} setFilter={setFilter}/>

            <div className="events-table-header flex row al-center j-sb">
                <label 
                    className="level" 
                    onClick={ _ => { setOrder( (prev) => (
                        {time: null, level: prev.level === null ? true 
                            : prev.level === true ? false 
                            : null
                        }
                    ))}}>
                    LEVEL {order.level === true ? "⇈" : order.level === false ? "⇊" : ""}
                </label>
                <label className="device">DEVICE</label>
                <label className="msg">MESSAGE</label>
                <label 
                    className="time"
                    onClick={_ => { setOrder( (prev) => (
                        {level: null, time: prev.time === null ? true
                            : prev.time === true ? false
                            : null
                        }
                    ))}}>
                    TIME MARK {order.time === true ? "⇈" : order.time === false ? "⇊" : ""}
                </label>
            </div>

            <div className="events-container">

                {events && events.length > 0 && events.map((event, i) => {
                    
                    const lvl = event.level as EventLevel
                    let shown = true;

                    if(lvl == EventLevel.info && !filter.infoShown) shown = false;
                    else if(lvl == EventLevel.warning && !filter.warningShown) shown = false;
                    else if(lvl == EventLevel.critical && !filter.criticalShown) shown = false;

                    return shown && (<EventLine
                        key={event.id}
                        id={event.id}
                        deviceId={event.deviceId}
                        level={event.level as EventLevel}
                        msg={event.msg}
                        timestamp={formatDateTime(event.timestamp)}
                        deviceName={event.deviceName}
                        />)
                })}

            </div>
        </>
    )
}

export default PrimaryEvents;