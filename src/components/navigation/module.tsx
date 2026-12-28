"use client";
import { usePage } from "@/contexts/pages-context";
import "./style.css"
import { PageContext } from "@/types/page-contexts";



const Navigation = () => {
    const { page, setPage } = usePage();

    return (
        <nav className="primary-navigation flex col al-center j-sa">
            <a className="flex center" onClick={_ => {setPage(PageContext.home)}}>
                <img src={'/icons/home.png'} />
            </a>
            <a className="flex center" onClick={_ => {setPage(PageContext.events)}}>
                <img src={'/icons/list.png'} />
            </a>
            <a className="flex center" onClick={_ => {setPage(PageContext.control)}}>
                <img src={'/icons/settings.png'} />
            </a>
        </nav>
    )
}

export default Navigation;