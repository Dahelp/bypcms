"use client";
import Notice from "./Notice";
export default function ErrorPage({reset}:{reset:()=>void}){return <Notice retry={reset}/>}
