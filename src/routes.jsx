
import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";

import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";        
import { People } from "./pages/People";    
import { Vehicles } from "./pages/Vehicles";
import { Planets } from "./pages/Planets"; 
import { Single } from "./pages/Single";    
import { Favorites } from "./pages/Favorites"; 

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />} errorElement={<h1>Not Found!</h1>}>
            
            <Route index element={<Home />} />
            <Route path="people" element={<People />} />
            <Route path="vehicles" element={<Vehicles />} />
            <Route path="planets" element={<Planets />} />
            <Route path="single/:type/:theId" element={<Single />} />
            <Route path="favorites" element={<Favorites />} />

        </Route>
    )
);