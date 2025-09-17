import Home from "./pages/Home/Home";
import NewUser from "./pages/NewUser/NewUser";
import Product from "./pages/Products/Product";
import Products from "./pages/Products/Products";
import UserList from "./pages/Users/UserList";

let routes =[
    {path:'/' ,element:<Home />},
    {path:'/users' ,element:<UserList />},
    {path:'/newUser' ,element:<NewUser />},
    {path:'/products' ,element:<Products />},
    {path:'/Products/:id',element:<Product />}

]
export default routes