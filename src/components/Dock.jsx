import React from 'react'
import "./dock.scss"

const Dock = ({ windowsState, setWindowsState }) => {
    return (
        <footer className='dock' aria-label="Application dock">
            <button
                type="button"
                aria-label="GitHub projects"
                onClick={() => { setWindowsState(state => ({ ...state, github: true })) }}
                className={`icon github ${windowsState.github ? 'active' : ''}`}><img src="/doc-icons/github.svg" alt="" /><span>Projects</span></button>
            <button
                type="button"
                aria-label="Notes"
                onClick={() => { setWindowsState(state => ({ ...state, note: true })) }}
                className={`icon note ${windowsState.note ? 'active' : ''}`}><img src="/doc-icons/note.svg" alt="" /><span>Notes</span></button>
            <button
                type="button"
                aria-label="Resume"
                onClick={() => { setWindowsState(state => ({ ...state, resume: true })) }}
                className={`icon pdf ${windowsState.resume ? 'active' : ''}`}><img src="/doc-icons/pdf.svg" alt="" /><span>Resume</span></button>
            <button
                type="button"
                aria-label="Open calendar"
                onClick={()=>{window.open("https://calendar.google.com/","_blank")}}
             className="icon calender"><img src="/doc-icons/calender.svg" alt="" /><span>Calendar</span></button>
            <button
                type="button"
                aria-label="Spotify"
                onClick={() => { setWindowsState(state => ({ ...state, spotify: true })) }}
                className={`icon spotify ${windowsState.spotify ? 'active' : ''}`}><img src="/doc-icons/spotify.svg" alt="" /><span>Music</span></button>
            <button
            type="button"
            aria-label="Send email"
            onClick={()=>{window.open("mailto:mdkamal@example.com","_blank")}}
             className="icon mail"><img src="/doc-icons/mail.svg" alt="" /><span>Email</span></button>
            <button
            type="button"
            aria-label="Open LinkedIn"
            onClick={()=>{window.open("https://www.linkedin.com/in/md-kasif-kamal-16b515326/","_blank")}}
            className="icon link"><img src="/doc-icons/link.svg" alt="" /><span>LinkedIn</span></button>
            <button
                type="button"
                aria-label="Terminal"
                onClick={() => { setWindowsState(state => ({ ...state, cli: true })) }}
                className={`icon cli ${windowsState.cli ? 'active' : ''}`}><img src="/doc-icons/cli.svg" alt="" /><span>Terminal</span></button>
        </footer>
    )
}

export default Dock