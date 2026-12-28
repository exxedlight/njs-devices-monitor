"use client";
import { useState } from "react";
import "./style.css";
import PrimaryHome from "@/components/primary-home/module";
import { usePage } from "@/contexts/pages-context";
import { PageContext } from "@/types/page-contexts";
import PrimaryEvents from "@/components/primary-events/module";
import PrimarySettings from "@/components/primary-settings/module";


export default function Home() {
  const {page, setPage} = usePage();
  
  return (
    <div className="wrapper">

      {page == PageContext.home && (<PrimaryHome/>)}
      {page == PageContext.events && (<PrimaryEvents/>)}
      {page == PageContext.control && (<PrimarySettings/>)}


    </div>
  );
}
