import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TeamRequest from "./pages/TeamRequest";
import MyProject from "./pages/MyProject";
import TeamMember from "./pages/TeamMember";
import Profile from "./pages/Profile";
import RootLayout from "./componets/RootLayout";
import Error from "./pages/Error";

const router = createBrowserRouter(
  createRoutesFromElements(
   <>
    <Route path="/registration" element={<Registration />}></Route>
    <Route path="/login" element={<Login />}></Route>
    <Route path="/*" element={<Error />}></Route>


    <Route path="/" element={<RootLayout />}>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/myproject" element={<MyProject />}></Route>
        <Route path="/teammember" element={<TeamMember />}></Route>
        <Route path="/teamrequest" element={<TeamRequest />}></Route>
        <Route path="/profile" element={<Profile />}></Route>
        

    </Route>
    
    
   </>
  )
);
const App = () => {
  return (
      <RouterProvider router={router} />
  )
}

export default App