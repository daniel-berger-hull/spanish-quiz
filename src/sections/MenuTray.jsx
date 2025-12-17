import {MENU_ICON} from './MenuIcons.js';

import './MenuTray.css';


function MenuTrayIcon({name,logo}){

    function myhandler() {
        console.log("Icon clicked");
    }

    return (       
            <div onClick={myhandler}>
                <img src={logo} title={name}></img>
            </div>
    );
}

function MenuTray() {

    return (
        <div id="menu-tray">
           { MENU_ICON.map(item => (    <MenuTrayIcon key={item.id} name={item.name} logo={item.logo} />)) }
        </div>
    );
}

export default MenuTray;