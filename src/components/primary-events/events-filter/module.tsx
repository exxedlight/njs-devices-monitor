"use client";
import { SetStateAction, useState } from "react";
import "./style.css";
import localFont from 'next/font/local'
import { EventFilter } from "@/types/client-props";

const nerdFont = localFont({
    src: '../../../fonts/SymbolsNerdFont-Regular.ttf',
    variable: '--nerd-symbols'
})

interface EventFilterProps{
    filter: EventFilter;
    setFilter: React.Dispatch<SetStateAction<EventFilter>>;
}

const EventsFilter = ({filter, setFilter} : EventFilterProps) => {

    /*const [infoVisible, setInfoVisible] = useState(true);
    const [warningVisible, setWarningVisible] = useState(true);
    const [criticalVisible, setCriticalVisible] = useState(true);*/

    return (
        <div className="events-filter flex row al-center">

            <div className="filter-variant flex col center" onClick={_=>setFilter((prev) => ({...prev, infoShown: !prev.infoShown}))}>
                <label 
                    className="header-label flex row j-sb"
                    style={{border: `2px solid ${filter.infoShown ? "rgb(57, 251, 167)" : "transparent"}`}}>
                        INFO<span className={nerdFont.variable}></span>
                </label>
            </div>

            <div className="filter-variant flex col center" onClick={_=>setFilter((prev) => ({...prev, warningShown: !prev.warningShown}))}>
                <label 
                    className="header-label flex row j-sb"
                    style={{border: `2px solid ${filter.warningShown ? "rgb(57, 251, 167)" : "transparent"}`}}>
                        WARNING<span className={nerdFont.variable}></span>
                </label>
            </div>

            <div className="filter-variant flex col center" onClick={_=>setFilter((prev) => ({...prev, criticalShown: !prev.criticalShown}))}>
                <label 
                    className="header-label flex row j-sb"
                    style={{border: `2px solid ${filter.criticalShown ? "rgb(57, 251, 167)" : "transparent"}`}}>
                        CRITICAL<span className={nerdFont.variable}>!!!</span>
                </label>
            </div>

        </div>
    )
}

export default EventsFilter;