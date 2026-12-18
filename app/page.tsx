import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <div className={styles.container}>
        <video height="452" width="768" controls>
          <source src="https://ik.imagekit.io/ikmedia/example_video.mp4" />
          Your browser does not support the video tag...
        </video>
      </div>
    </main>
  );
}
