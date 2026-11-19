"use client";
import React from "react";
import { useAppSelector } from "@/redux/hook";
import CouterComponent from "./CouterComponent";
export default function CouterResult() {
  const count = useAppSelector((state) => state.counter.value);

  return (
    <div>
      <div>couter: {count} </div>
      <CouterComponent />
    </div>
  );
}
