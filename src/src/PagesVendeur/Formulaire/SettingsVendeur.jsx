import { React, useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../helpers/AuthContext';
import AccountService from '../../services/AccountService';
import { useNavigate } from 'react-router';
import { Routes, Route, Link, Outlet } from 'react-router-dom';

/* Components */
//import EditProfile from '../components/EditProfile';
import ChangeEmail from '../../PagesCommun/components/ChangeEmail';
import ChangePassword from '../../PagesCommun/components/ChangePassword';
import Loading from '../../PagesCommun/components/Loading';

/* Import react boostrap styling */
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import Nav from 'react-bootstrap/Nav';

import '../../cssfiles/font-family.css';
import '../../cssfiles/styleClient.css';
import '../../cssfiles/Responsive.css';
import HeaderVendeur from '../comp/headerVendeur';

function Settings() {



    const navigate = useNavigate();
    const { authState } = useContext(AuthContext);
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    // User has to be logged in to access this page
    useEffect(() => {
        console.log("authState status is " + authState.status);
        console.log("authState id is " + authState.id);

        if (authState.status === 'undefined') {
            setIsLoading(true);
        } else {
            setIsLoading(false);
        }

        if (authState.status === false) {
            navigate("/login");
        }

    }, [authState, navigate]);
    // User has to be logged in to access this page
    useEffect(() => {
        console.log("authState status is " + authState.status);
        console.log("authState id is " + authState.id);
    
        if (authState.status === 'undefined') {
            setIsLoading(true);
        } else {
            setIsLoading(false);
        }
    
        if (authState.status === false) {
            navigate("/login");
        }
    
    }, [authState, navigate]);
    return (
        <>
        <HeaderVendeur />
        <div>
            {isLoading ? (
                <Loading />
            ) : (
                <div className="border container-sm my-5 main-forms">
                    <div style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-evenly',
                            }}
                        >
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <Link
                                    to="/account/settingsVendeur/edit"
                                    style={{ textDecoration: 'none' }}
                                >
                                    Edit Profile
                                </Link>
                            </div>
                           
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <Link
                                    to="/account/settings/delete-account"
                                    style={{ textDecoration: 'none' }}
                                >
                                    Delete Account
                                </Link>
                            </div>
                        </div>
                    </div>


                    <Outlet />
                </div>
            )}
        </div>
        </>
    );
}

export default Settings;