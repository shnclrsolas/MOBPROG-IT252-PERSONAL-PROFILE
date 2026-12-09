import {useEffect} from 'react';
export default function withLogger(Component){return function Logged(props){useEffect(()=>{console.log('Portfolio component opened');},[]);return <Component {...props}/>;};}
