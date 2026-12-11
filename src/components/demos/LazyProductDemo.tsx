"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";

const ProductDemo = dynamic(() => import("./ProductDemo"), { ssr: false, loading: () => <div className="demo-placeholder" aria-hidden="true" /> });
export default function LazyProductDemo(props: { kind: "portfolio" | "mail"; language: "es" | "en" }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "300px" });
  return <div ref={ref} id={`${props.kind}-demo`} className={`demo-slot demo-slot--${props.kind}`}>{visible ? <ProductDemo {...props} /> : <div className="demo-placeholder" aria-hidden="true" />}</div>;
}
