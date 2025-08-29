import { FaInstagramSquare, FaFacebookSquare, FaWhatsapp, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import styles from './Contato.module.css'
export default function Contato(){
    return(
        <div className={styles.fundo}>
            <div className={styles.card}>
                <h2 className={styles.texto}>Entre em contato</h2>
                <div className={styles.icones}>
                    <a href="https://www.instagram.com" target="_blank" ><FaInstagramSquare/></a>
                    <a href="https://www.facebook.com" target="_blank"><FaFacebookSquare/></a>
                    <a href="https://www.whatsapp.com" target="_blank"><FaWhatsapp/></a>
                    <a href="https://github.com/" target="_blank"><FaGithub/></a>
                    <a href="https://mail.google.com/mail/u/0/#inbox" target="_blank"><MdEmail/></a>
                </div>
            </div>
        </div>
    )
}<a></a>