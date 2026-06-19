import React from 'react'

const headerNav = [
    {
        title : "intro",
        url : "/",
    },
    {
        title : "Site",
        url : "/",
    },
    {
        title : "Skill",
        url : "/",
    },
    {
        title : "Port",
        url : "/",
    },
    {
        title : "Contact",
        url : "/",
    },
]

const Header = () => {
  return (
    <header id='header' role='banner'>
        <div className="header_inner">
            <h1 className='header_logo'>
                <a href="/">Portfolio <em>react.js</em></a>
            </h1>
            <div className="header_nav show">
                <ul>
                    {
                        headerNav.map((nav,key)=>(
                            <li key={key}><a href={nav.url}>{nav.title}</a></li>
                        ))
                    }
                    {/* <li><a href="/">Intro</a></li>
                    <li><a href="/">Site</a></li>
                    <li><a href="/">Skill</a></li>
                    <li><a href="/">Port</a></li>
                    <li><a href="/">Contact</a></li> */}
                </ul>
            </div>
            <div className="header_nav_m">

                <span></span>
            </div>
        </div>
    </header>
  )
}

export default Header
