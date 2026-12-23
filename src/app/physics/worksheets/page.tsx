import type { Metadata } from "next";
import { WorksheetDesk } from "./worksheet-desk";
export const metadata: Metadata = { title:"Physics notebook · Cryonex Study", description:"Read from-scratch physics notes, explore interactive diagrams and work through your school worksheets one step at a time.", robots:{index:false,follow:false} };
export default function WorksheetPage(){ return <WorksheetDesk />; }
