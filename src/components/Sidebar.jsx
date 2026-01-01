import styles from './Sidebar.module.css'
function Sidebar({title, menuItems, bgColor}){
    return(
        <div className={styles.sidebar}
        style={{backgroundColor:bgColor}}>
            <h2 className={styles.title} >{title}</h2>
            <ul className={styles.menu}>
                {menuItems.map((item, index) => (
                    <li key={index}
        className={styles.menuItems}> {item}</li>
                ))}
            </ul>
      
      </div>
       
      
    );
}
export default Sidebar