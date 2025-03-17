import React from 'react';
import { Outlet} from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import MenuBar from '../Components/Menu/MenuBar';
import Footer from '../Components/Footer';
import LoginModal from '../Components/Modals/LoginModal';
import RegistreModal from '../Components/Modals/RegistreModal';
import SignUpEmailVerify from "../Components/Modals/SignUpEmailVerify";
import ResetEmailVerify from '../Components/Modals/VerifyCodeModal';
import ResetPwd from '../Components/Modals/ResetPwdModal';
import UpdateEmail from '../Components/Modals/UpdateEmail';
import EditPostModal from '../Components/Modals/Post/EditREModal';



const Layout: React.FC = () => {
 
  return (
    <>
      <MenuBar />
      <main className="App">
        <Outlet />
      </main>
      <ToastContainer/>
      <Footer />
      <LoginModal />
      <RegistreModal />
      <SignUpEmailVerify />
      <ResetPwd />
      <ResetEmailVerify/>
      <UpdateEmail/>
    </>
  );
};

export default Layout;
