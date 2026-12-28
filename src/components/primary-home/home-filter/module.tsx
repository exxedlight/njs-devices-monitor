"use client";
import React, { SetStateAction, useEffect, useRef, useState } from "react";
import "./style.css";
import localFont from 'next/font/local'
import { DeviceFilter } from "@/types/client-props";
import { DeviceType, Room } from "@/types/db-schema";

const nerdFont = localFont({
    src: '../../../fonts/SymbolsNerdFont-Regular.ttf',
    variable: '--nerd-symbols'
})

interface HomeFilterProps {
    rooms: Room[];
    types: DeviceType[];
    filter: DeviceFilter;
    setFilter: React.Dispatch<SetStateAction<DeviceFilter>>
}

const HomeFilter = (props: HomeFilterProps) => {

    const [deviceTypePopUpVisible, setDeviceTypePopUpVisible] = useState(false);
    const roomSelectRef = useRef<HTMLSelectElement>(null);

    const toggleType = (id: number) => {
        props.setFilter(prev => {
            const isCurrentlyChecked = prev.shownTypes.includes(id)
            if (isCurrentlyChecked) {
            // Убираем
            return { ...prev, shownTypes: prev.shownTypes.filter(x => x !== id) }
            } else {
            // Добавляем
            return { ...prev, shownTypes: [...prev.shownTypes, id] }
            }
        })
    }


    return (
        <div className="devices-filter flex row al-center">

            <div className="filter-variant flex col center">
                <label className="header-label flex row j-sb" onClick={_ => { setDeviceTypePopUpVisible(!deviceTypePopUpVisible) }}>Device type <span className={nerdFont.variable}></span></label>
                {deviceTypePopUpVisible && (
                    <div className="filter-pop-up">
                        {props.types && props.types.map((t,i) => (
                            <div className="filter-row" key={i}>
                                <input 
                                    type="checkbox" 
                                    checked={props.filter.shownTypes.includes(t.id)}
                                    onChange={() => toggleType(t.id)}
                                />
                                <label>{t.name}</label>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div 
                className="filter-variant flex col center" 
                onClick={_=>{props.setFilter(prev => ({...prev, onlineShown: !prev.onlineShown}))}}>
                <label 
                    className="header-label flex row j-sb"
                    style={{border: `2px solid ${props.filter.onlineShown ? "rgb(57, 251, 167)" : "transparent"}`}}>
                        Online<span className={nerdFont.variable}></span>
                </label>
            </div>

            <div 
                className="filter-variant flex col center" 
                onClick={_=>{props.setFilter(prev => ({...prev, offlineShown: !prev.offlineShown}))}}>
                <label 
                    className="header-label flex row j-sb"
                    style={{border: `2px solid ${props.filter.offlineShown ? "rgb(57, 251, 167)" : "transparent"}`}}>
                        Offline<span className={nerdFont.variable}></span>
                </label>
            </div>

            <div className="room-label filter-variant flex col center" onClick={_=>{roomSelectRef.current?.click()}}>
                <label className="header-label flex row j-sb" onClick={() => {

                    roomSelectRef.current?.style.left == "110%" ?  
                        roomSelectRef.current?.style.setProperty("left", "0") :
                        roomSelectRef.current?.style.setProperty("left", "110%");
                }}>
                    Room<span className={nerdFont.variable}></span>
                </label>
                <select className="room-select" ref={roomSelectRef} value={props.filter.roomId ?? -1} onChange={e => props.setFilter((prev) => ({...prev, roomId: Number(e.target.value) == -1 ? null : Number(e.target.value)}))}>
                    <option value={-1}>All</option>
                    {props.rooms.map((r, i) => (
                        <option key={i} value={r.id}>{r.name}</option>
                    ))}
                </select>
            </div>

        </div>
    )
}

export default HomeFilter;