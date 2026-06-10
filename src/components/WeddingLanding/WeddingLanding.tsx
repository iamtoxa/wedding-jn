import Cloth from '../Cloth'
import Date from '../Date'
import Description from '../Description'
import Footer from '../Footer'
import Hero from '../Hero'
import Living from '../Living'
import Place from '../Place'
import Time from '../Time'
import styles from './WeddingLanding.module.scss'
 
export function WeddingLanding() {
  return (
    <main className={styles.page}>
      <Hero/>
      <Description/>
      <Date/>
      <Place/>
      <Time/>
      <Cloth/>
      <Living/>
      <Footer/>
    </main>
  )
}
