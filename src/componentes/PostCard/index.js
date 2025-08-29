
import styles from './PostCard.module.css'

export default function PostCard(props){
    return(
        
            <a href={props.endereco} 
            target="_blank" 
            rel="noopener noreferrer">
                <div className={styles.post}>
                    <img
                        className={styles.capa}
                        src='https://smartconsulting.com.br/wp-content/uploads/2021/07/Ferramenta-de-gestao-de-projetos-1-1024x576.jpg'
                        alt='Imagem de capa do post'
                    />
                    <h2 className={styles.titulo}>
                        {props.titulo}
                    </h2>
                   <button className={styles.botaoPersonalizado}>
                        Visualizar
                   </button>
                
                </div>
            </a>
        
    )
}