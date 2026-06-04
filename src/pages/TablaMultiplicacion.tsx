import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import MetodoTablaMultiplicar from '../components/MetodoTablaMultiplicar';
import './Home.css';

const TablaMultiplicacion: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
               </IonButtons>
          <IonTitle>Blank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <MetodoTablaMultiplicar/>
      </IonContent>
    </IonPage>
  );
};

export default TablaMultiplicacion;
