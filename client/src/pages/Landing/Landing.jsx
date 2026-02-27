import React from 'react'
import Navbar from '../../components/Navbar';
import { Link } from 'react-router-dom';
import styles from './Landing.module.css';
import landing from '../../assets/landing.png';

function Landing () {
    return (
        <div>
            <Navbar/>
            <div className={styles.landing__wrapper}>
            <div className={styles.landing__text}>
                <h1> Schedule Your Daily Task With <span className="primaryText">Dodo!</span></h1>
                <div className ='btnWrapper'>
                <Link to="/register" className={styles.primaryBtn}>Register</Link>
                <Link to="/login" className={styles.secondaryBtn}>Login</Link>
                </div>
            </div>
                <div className={styles.landing__img}>
                    <img src={landing} alt ="landing"/>
                </div>
            </div>
        </div>
    )
}

export default Landing;