import PostHabilidades from "../PostHabilidades";
import { FaJsSquare, FaCss3Alt, FaHtml5, FaReact} from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import styles from './Habilidades.module.css'
import { SiCanva } from "react-icons/si";

export default function Habilidades(){
    return(
        <div>
            <h2 className={styles.titulo}>Minhas habilidades</h2>
            <div className={styles.espacamento}>
                <PostHabilidades nomeLinguagem = "Java Script" imagem ={<FaJsSquare />} nivel="Intermediário" endereco="https://www.w3schools.com/Js/" />
                <PostHabilidades nomeLinguagem="CSS" imagem={<FaCss3Alt />} nivel="Avançado" endereco="https://www.w3schools.com/Css/" />
                <PostHabilidades nomeLinguagem= "HTML" imagem={<FaHtml5 />} nivel="Avançado" endereco="https://www.w3schools.com/HTML/"/>
                <PostHabilidades nomeLinguagem = "C#" imagem={<TbBrandCSharp/>} nivel="Básico" endereco="https://www.w3schools.com/cs/index.php" />
                <PostHabilidades nomeLinguagem="React" imagem={<FaReact />} nivel="Intermediário" endereco="https://www.w3schools.com/React/"  />
                <PostHabilidades nomeLinguagem="Canva" imagem={<SiCanva/>} nivel="Avançado" endereco="https://www.canva.com/pt_br/" />
            </div>
        </div>
    )
    
}