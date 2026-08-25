import React from 'react';
import {createRoot} from 'react-dom/client';
import Game from './app/Game';
import './app/globals.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><main className="game-shell"><Game/></main></React.StrictMode>);
