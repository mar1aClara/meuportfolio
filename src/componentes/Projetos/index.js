import PostCard from '../PostCard'
import styles from './Projetos.module.css'

export default function Projetos(){
    return(

        <div className={styles.corFundo}>
            <h2 className={styles.letra}>Projetos</h2>
            <div className={styles.cards}>
                <PostCard titulo='Site Completo' endereco='https://sitecompleto-six.vercel.app/'/>
                <PostCard titulo='Site ECO' endereco='https://sitecss-sigma.vercel.app/'/>
                <PostCard titulo='Kids Channel' endereco='https://mar1aclara.github.io/kidschannel/'/>
                <PostCard titulo='Empresa Ficticia' endereco='https://empresaficticiamariaclara.vercel.app/'/>
                <PostCard titulo='Organo' endereco='https://organo-hazel-phi.vercel.app/' />
                
            </div>
        </div>
    )
}