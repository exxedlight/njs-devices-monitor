"use client";
import { useEffect, useState } from "react";
import "./style.css";
import { Room } from "@/types/db-schema";

const PrimarySettings = () => {

    const [rooms, setRooms] = useState<Room[]>();
    const [editedRooms, setEditedRooms] = useState<Record<string, string>>({});
    const [newRoomName, setNewRoomName] = useState("");
    const [toastText, setToastText] = useState("");
    const [toastOpacity, setToastOpacity] = useState(0.0);

    const FetchRooms = async () => {
        const res = await fetch('/api/rooms', {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        
        const data = await res.json() as Room[];
        
        setRooms(data);
        
        const initialEdited = data.reduce((acc, r) => {
            acc[r.id] = r.name;
            return acc;
        }, {} as Record<string, string>);
        
        setEditedRooms(initialEdited);
    };

    useEffect(() => {
        FetchRooms();
    }, []);

    const handleNameChange = (id: number, name: string) => {
        setEditedRooms(prev => ({ ...prev, [id]: name }));
    };

    const handleSave = async () => {
        if(!rooms) return;

        if(!window.confirm("Are you sure want to save all changes in room names?"))
            return;

        const updates = rooms.map(r => ({
            id: r.id,
            name: editedRooms[r.id]
        }));

        await fetch('/api/rooms', {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ rooms: updates })
        });

        FetchRooms();
        PopToast("All changes saved in DB");
    };

    const handleDelete = async (id: number) => {
        if(!window.confirm("Are you sure want to delete this room?"))
            return;

        await fetch(`/api/rooms?roomId=${id}`, {
            method: "DELETE"
        });

        FetchRooms();
        PopToast("Room removed from DB");
    }

    const handleAddNewRoom = async () => {
        await fetch(`/api/rooms`, {
            method: "POST",
            body: JSON.stringify({roomName: newRoomName})
        });
        setNewRoomName("");
        FetchRooms();
        PopToast("Room added");
    }

    const PopToast = (text: string) => {
        setToastText(text);

        const fadeIn = setTimeout(() => {
            setToastOpacity(1);
            const fadeOut = setTimeout(() => {
                setToastOpacity(0);
            }, 1000);
        }, 10);
    }

    return (
        <>
            <div className="settings-wrapper flex row j-sb al-start">


                    <div className="toast-box" style={{opacity: toastOpacity}}>
                        <label>{toastText}</label>
                    </div>


                <div className="clear-box flex">
                    <div className="settings-button" onClick={async () => {await fetch('/api/events/all', {method: "DELETE"}); PopToast("All events log are cleared!")}}>
                        <img src={"/icons/log.png"} />
                        <label>Clear all event logs</label>
                    </div>
                    <div className="settings-button" onClick={async () => {await fetch('/api/activity/all', {method: "DELETE"}); PopToast("All activity data was cleared!")}}>
                        <img src={"/icons/connection.png"} />
                        <label>Clear all activity log</label>
                    </div>
                    <div className="settings-button">
                        <img src={"/icons/motion.png"} />
                        <label>Clear devices replacements</label>
                    </div>
                </div>

                <div className="rooms-box flex col">
                    <h2>ROOMS</h2>
                    <button className="save-changes-btn" onClick={handleSave}>Save</button>
                    <div className="existed-rooms flex col al-center j-start">
                        {rooms && rooms.map((r, i) => (

                            <div className="room-row flex row al-center" key={r.id}>
                                <input 
                                    type="text" 
                                    value={editedRooms[r.id] || ''} 
                                    onChange={e => handleNameChange(Number(r.id), e.target.value)}
                                />
                                <button onClick={() => handleDelete(r.id)}>
                                    <img src={"/icons/trash.png"}/>
                                </button>
                            </div>

                        ))}
                        
                    </div>
                    <div className="add-row flex row al-center j-sb">
                        <label>New room name:</label>
                        <input type="text" value={newRoomName} onChange={e => setNewRoomName(e.target.value)}/>
                        <button onClick={handleAddNewRoom}>Add</button>
                    </div>
                </div>

                
            </div>
        </>
    )
}

export default PrimarySettings;