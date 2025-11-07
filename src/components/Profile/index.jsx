import styles from './Profile.module.css';

const Profile = ({userName}) => {

    return(
        <header className={styles.header}>
            <img className={styles.profile_picture} src={`https://github.com/${userName}.png`} alt="Profile picture" />
            <h2 className={styles.name}>{userName}</h2>
        </header>
    )
}

export default Profile