 import styles from './Videogrid.module.css'
 function Videogrid({ videos }) {
    return (
        <div className={styles.grid}>
            {videos.map((title, index)=> (
                <div className={styles.card} key={index}>
                    <div className={styles.thumbnail}></div>
                <p>{title}</p>
                </div>
            ))}
        </div>
    )
 }
export default Videogrid