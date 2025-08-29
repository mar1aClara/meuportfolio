import styles from './Banner.module.css'
// import minhaFoto from 'assets/minhaFoto.jpg'

export default function Banner(){
    return(
        <div className={styles.banner}>
            <div className={styles.apresentacao}>

                <h1 className={styles.titulo}>
                    Olá, Mundo!
                </h1>

                <p className={styles.paragrafo}>Boas vindas ao meu portifólio! Eu sou a Maria Clara Pereira da Silva, estudante do Curso de Desenvolvimento de Sistemas do Senai. </p>
            </div>

             <div className={styles.imagens}>

                <img 
                    className={styles.minhaFoto}
                    src = "https://cdn0.peritoanimal.com.br/pt/posts/4/2/3/os_10_gatos_mais_raros_do_mundo_21324_600.jpg"
                    alt = 'Foto de perfil'
                /> 
            </div> 
        </div>
    )
}