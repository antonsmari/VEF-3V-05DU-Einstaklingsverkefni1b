"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
    src: string;
    src2: string;
}

export default function MyImage(props: Props) {
    const [currentSrc, setCurrentSrc] = useState(props.src);
    const [counter, setCounter] = useState(0);
    const [classNames, setClassNames] = useState("mx-auto mb-8");
    const [classNames2, setClassNames2] = useState("");

    const toggle = () => {
        setCurrentSrc((s) => (s === props.src ? props.src2 : props.src));
        setCounter((c) => c + 1);

        if (counter >= 10) {
            setClassNames("mx-auto mb-8 screensaver");
            setClassNames2("dvd-wrap");
        }
    };

    return (
        <div className={classNames2}>
            <Image
                src={currentSrc}
                alt="Logo"
                width={350}
                height={350}
                className={classNames}
                onClick={toggle}
            />
        </div>
    );
}