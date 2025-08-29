import styles from './PostHabilidades.module.css'

export default function PostHabilidades (props){
    return(
        
            <div className={styles.post}>
                <a href={props.endereco} 
                    target="_blank" 
                    rel="noopener noreferrer">
                    <div className={styles.header}>
                        <div className={styles.icon}>{props.imagem}</div>
                        <h2 className={styles.nome}>{props.nomeLinguagem}</h2>
                    </div>
                    <p className={styles.nivel}>Nível: {props.nivel}</p>
                </a>
            </div>
            

    )
}