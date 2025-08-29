
import styles from './Menu.module.css'


function Menu(){
    return(
        <header>
            <nav className={styles.navegacao}>
                <a href='#sobremim'>Sobre Mim</a>
                <a href='#projetos'>Projetos</a>
                <a href='#habilidades'>Habilidades</a>
                <a href='#contato'>Contato</a>
            </nav>
        </header>
    )
}

export default Menu