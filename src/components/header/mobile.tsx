"use client";

import React from "react";
import Button from "../button";
import { IoIosMenu } from "react-icons/io";
import { Nav } from "./nav";
import { IoClose } from "react-icons/io5";

export function Mobile() {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <div className="flex xl:hidden">
      <Button variant="icon" onClick={() => setOpen(true)}>
        <IoIosMenu size={28} />
      </Button>

      <div
        className={
          (open ? "block" : "hidden") +
          " fixed inset-0 bg-ink-900/95 backdrop-blur-md z-50"
        }
      >
        <Button
          variant="icon"
          className="absolute top-6 right-6"
          onClick={() => setOpen(false)}
        >
          <IoClose size={28} />
        </Button>

        <div className="flex h-full items-center justify-center">
          <Nav onClick={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}
