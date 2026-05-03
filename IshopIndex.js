import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
import { IshopeHome } from "./IshopeHome";
import { IshopeRegister } from "./IshopeRegister";
import {IshopeLogin} from "./IshopeLogin";
import {IshopDeshboard} from "./IshopDeshboard";
import {IshopProducts} from "./IshopProducts";
export function IshopIndex(){
    return(
        <div>
            <header className="bg-danger text-white text-center p-2">
                <h1>IShop-Online Store</h1>
            </header>
            <section className="m-2 row">
                <BrowserRouter>
                <nav className="col-3">
                    <div>
                        <Link className="btn btn-danger w-100 m-1" to="/home">Home</Link>
                    </div>
                    <div>
                        <Link className="btn btn-danger w-100 m-1" to="/register">Register</Link>
                    </div>
                    <div>
                        <Link className="btn btn-danger w-100 m-1" to="/login">Login</Link>
                    </div>
                    <div>
                        <Link className="btn btn-danger w-100 m-1" to="/deshboard">Deshboard</Link>
                    </div>
                </nav>
                <main className="col-9">
                   <Routes>
                   <Route path="/" element={<IshopeHome/>}/>
                    <Route path="home" element={<IshopeHome/>}/>
                    <Route path="register" element={< IshopeRegister/>}/>
                      <Route path="login" element={< IshopeLogin/>}/>
                        <Route path="deshboard" element={< IshopDeshboard/>}/>
                        <Route path="Products/:category" element={<IshopProducts></IshopProducts>}/>
                        <Route path="errorPage" element={
                            <main>
                                <h2 className="text-danger">Invalid Credintials</h2>
                                <Link to="/login">Try Again</Link>
                            </main>
                        }/>
                   </Routes>
                </main>
                </BrowserRouter>
            </section>
        </div>
    )
}