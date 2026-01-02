import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import 'jquery/dist/jquery.slim.min';
import 'popper.js/dist/umd/popper.min';
import Login from './jufinance/Login';
import Otp from './jufinance/Otp';
import Register from './jufinance/Register';
import Permission from './jufinance/Permission';
import SelectCompany from './jufinance/SelectCompany';
import PanVerifecation from './jufinance/PanVerifecation';
import Address from './jufinance/Address';
import TransUnion from './jufinance/TransUnion';
import Kyc from './jufinance/Kyc';
import Selfie from './jufinance/Selfie';
import IncomeVerification from './jufinance/IncomeVerification';
import Approvedloan from './jufinance/Approvedloan';
import Employmentdetails from './jufinance/Employmentdetails';
import Profile from './jufinance/Profile';
import Reference from './jufinance/Reference';
import Bankdetail from './jufinance/BankDetail';
import Approved from './jufinance/Approved';
import LoanInfo from './jufinance/LoanInfo';
import EmiSchedule from './jufinance/EmiSchedule';
import LoanDetails from './jufinance/LoanDetails';
import EmiDetails from './jufinance/EmiDetails';
import Digiloacker from './jufinance/Digilocker';
import ProductTypes from './jufinance/ProductTypes';
import Pincode from './jufinance/Pincode';
import RoughPage from './jufinance/RoughPage';
import DigiSuccess from './jufinance/DigiSuccess';
import Income from './jufinance/Income';
import IncomeSuccess from './jufinance/IncomeSuccess'
import TechnicalIssue from './jufinance/TechnicalIssue';
import CustomerEmiPage from './jufinance/CustomerEmiPage';
import CustomerTransUnion from './jufinance/CustomerTransUnion';
import CustomerProfile from './jufinance/CustomerProfile';
import FandQ from './jufinance/FandQ';
import EncryptDecrypt from './jufinance/api/EncryptDecrypt';
import Nominee from './jufinance/Nominee';
import BureauDetail from './jufinance/BureauDetail';
import DocumentUpload from './jufinance/DocumentUpload';
import CustomerList from './jufinance/CustomerList';
import LoanList from './jufinance/LoanList';
import CustomerLoanList from './jufinance/CustomerLoanList';
import RepaymentList from './jufinance/RepaymentList';
import CreditReport from './jufinance/CreditReport';
import PnbAutoTrigger from './jufinance/PnbAutoTrigger';
import CibilUpload from './jufinance/CibilUpload';
import CreditCheck from './jufinance/CreditCheck';
import { SplashScreen } from '@capacitor/splash-screen';
import { useEffect } from 'react';
import Home from './jufinance/Home';
import Attendance from './jufinance/Attendance';
// import withSession from './jufinance/withSession';
// import CreditReport from './jufinance/CreditReport'; 

const App = () => {
useEffect(() => {
  setTimeout(() => {
    SplashScreen.hide();
  }, 2000);
}, []);
    const router = createBrowserRouter([

        {
            path: "/Pincode",
            element: <Pincode />
        },
        {
            path: "/",
            element: <Home />
        },
        {
            path: "/Login",
            element: <Login />
        },
        {
            path: "/Otp",
            element: <Otp  />
        },
        {
            path: "/Register",
            element: <Register />
        },
        {
            path: "/Permission",
            element: <Permission/>
        },
        {
            path: "/LoanList",
            element: <LoanList />
        },
        {
            path: "/CustomerLoanList",
            element: <CustomerLoanList/>
        },
        {
            path: "/RepaymentList",
            element: <RepaymentList/>
        },
        {
            path: "/SelectCompany",
            element: <SelectCompany/>
        },
        {
        path: "/ProductTypes",
        element: <ProductTypes/>
        },
        {
            path: "/PanVerifecation",
            element: <PanVerifecation/>
        },
        {
            path: "/Address",
            element: <Address/>
        },
        {
            path: "/TransUnion",
            element: <TransUnion/>
        },
        {
            path: "/CustomerTransUnion",
            element: <CustomerTransUnion/>
        },
        {
            path: "/Kyc",
            element: <Kyc/>
        },
        {
            path: "/Digilocker",
            element: <Digiloacker/>
        },
        {
            path: "/DigiSuccess",
            element: <DigiSuccess/>
        },
        {
            path: "/Selfie",
            element: <Selfie/>
        },
        {
            path: "/Income",
            element: <Income/>
        },
        {
            path: "/IncomeVerification",
            element: <IncomeVerification/>
        },
        {
            path: "/IncomeSuccess",
            element: <IncomeSuccess/>
        },
        {
            path: "/Approvedloan",
            element: <Approvedloan/>
        },
        {
            path: "/Employmentdetails",
            element: <Employmentdetails/>
        },
        {
            path: "/Profile",
            element: <Profile/>
        },
        // {
        //     path: "/CreditReport",
        //     element: <Profile element={withSession(CreditReport)}/>
        // },
        {
            path: "/CreditReport",
            element: <CreditReport />
        },
        {
            path: "/CreditCheck",
            element: <CreditCheck />
        },
        {
            path: "/CibilUpload",
            element: <CibilUpload />
        },
        {
            path: "/PnbAutoTrigger",
            element: <PnbAutoTrigger />
        },
        {
            path: "/CustomerProfile",
            element: <CustomerProfile/>
        },
        {
            path: "/Reference",
            element: <Reference/>
        },
        {
            path: "/Nominee",
            element: <Nominee/>
        },
        {
            path: "/BureauDetail",
            element: <BureauDetail/>
        },
        {
            path: "/DocumentUpload",
            element: <DocumentUpload/>
        },
        {
             path: "/BankDetail",
             element: <Bankdetail />
         },
        {
             path: "/Approved",
             element: <Approved />
         },
        {
             path: "/LoanInfo",
             element: <LoanInfo/>
        },
        {
            path: "/CustomerList",
            element: <CustomerList />
       },
        {
            path: "/CustomerEmiPage",
            element: <CustomerEmiPage/>
        },
        {
            path: "/TechnicalIssue",
            element: <TechnicalIssue/>
        },
        {
              path: "/EmiSchedule",
              element: <EmiSchedule/>
        },
        {
               path: "/LoanDetails",
               element: <LoanDetails/>
        },
        {
                path: "/EmiDetails",
                element: <EmiDetails/>
        },
        {
                path: "/RoughPage",
                element: <RoughPage/>
        },
        {
            path: "/FandQ",
            element: <FandQ />
        },
        {
            path: "/EncryptDecrypt",
            element: <EncryptDecrypt/>
        }, 
        {
            path: "/Attendance",
            element: <Attendance/>
        }

    ]);
    return (
        <RouterProvider router={router} />
        
    );
      
}
export default App;
