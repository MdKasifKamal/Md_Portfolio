import React from 'react'
import { Rnd } from 'react-rnd'
import "./window.scss"

const MacWindow = ({ children, width = "40vw", height = "40vh", windowName, setWindowsState }) => {
    const title = windowName ? `${windowName.charAt(0).toUpperCase()}${windowName.slice(1)} — Md Kamal` : 'Md Kamal'

    return (
        <Rnd
            bounds="parent"
            dragHandleClassName="window-drag-handle"
            style={{ zIndex: 20 }}
            default={{
                width: width,
                height: height,
                x: window.innerWidth < 760 ? 12 : Math.max(180, window.innerWidth * 0.2),
                y: window.innerWidth < 760 ? 70 : 92
            }}
            minWidth={window.innerWidth < 760 ? 280 : 360}
            minHeight={240}
        >
            <div className="window">
                <div className="nav window-drag-handle">
                    <div className="dots">
                        <div onClick={() => setWindowsState(state => ({ ...state, [windowName]: false }))} className="dot red"></div>
                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>

                    <div className="title"><p>{title}</p></div>

                </div>
                <div className="main-content">
                    {children}
                </div>
            </div>
        </Rnd>
    )
}

export default MacWindow