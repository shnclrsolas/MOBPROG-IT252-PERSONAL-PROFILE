import {useEffect,useRef} from 'react';
import {createPortal} from 'react-dom';
export default function Modal({title,children,onClose}){const ref=useRef(null);useEffect(()=>{const d=ref.current;d.showModal();return ()=>d.close();},[]);return createPortal(<dialog ref={ref} onCancel={e=>{e.preventDefault();onClose();}}><h2>{title}</h2>{children}<button onClick={onClose}>Close ✕</button></dialog>,document.getElementById('modal-root'));}
