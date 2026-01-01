import styles from './Navbar.module.css'
function Navbar({placeholder , buttonText,profileIcon})
{
    return(
        <div className={styles.navbar}>
            <input type="text" placeholder={placeholder}/>
            <button>{buttonText}</button>
            <div className={styles.profile}>{profileIcon}</div>
        </div>

    );
}
export default Navbar