import { useState, useEffect } from 'react'
import RechercheVille from './components/RechercheVille/RechercheVille'
import CarteMeteo from './components/CarteMeteo/CarteMeteo'
import EtatChargement from './components/EtatChargement/EtatChargement'

// La Clé API est récupérée depuis le fichier .env pour éviter quelle soit visible sur GITHUB
const CLE_API = import.meta.env.VITE_CLE_METEO

function App() {
  // Grâce à cette constance la Ville Cotonou sera affichée par défaut et changé à chaque recherche
  const [ville, setVille] = useState('Cotonou')

  // cette constance contient l'objet retourné par l'API OpenWeatherMap
  const [donnees, setDonnees] = useState(null)
  
  // Permet d'afficher le composant Etat chargement 
  const [chargement, setChargement] = useState(false)

  //Contient une erreur si l'API échoue
  const [erreur, setErreur] = useState(null)

  // Fonction principale — récupère la météo d'une ville
  async function recupererMeteo(nomVille) {
    // On démarre le chargement et on efface les erreurs précédentes
    setChargement(true)
    setErreur(null)

    try {
      // Construction de l'URL avec les paramètres
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${nomVille}&appid=${CLE_API}&units=metric&lang=fr`

      const reponse = await fetch(url)

      // L'API retourne un code 404 si la ville n'existe pas
      // fetch ne lance pas d'erreur automatiquement pour les codes 4xx
      // On doit vérifier manuellement avec reponse.ok
      if (!reponse.ok) {
        if (reponse.status === 404) {
          throw new Error(`Ville "${nomVille}" introuvable. Vérifiez l'orthographe.`)
        }
        throw new Error('Une erreur est survenue. Réessayez plus tard.')
      }

      // .json() converti la réponse texte en objet JavaScript
      const donnees = await reponse.json()
      //Ceci permet de sauvegarder les données 
      setDonnees(donnees)

    } catch (erreur) {
      // Catch récupère tout les messages d'erreurs — qu'il vienne de notre throw ou d'un problème réseau
      setErreur(erreur.message)
      setDonnees(null)
    } finally {
      // finally s'exécute toujours — succès ou erreur
      // le chargement s'arrête dans tous les cas
      setChargement(false)
    }
  }

  // Chargement automatique au démarrage avec la ville par défaut
  useEffect(() => {
    recupererMeteo(ville)
  }, [])
  // Le tableau vide [] signifie — exécute ceci une seule fois au montage du composant

  // ce bloc est appelée par RechercheVille quand l'utilisateur soumet le formulaire avec une nouvelle ville
  function gererRecherche(nouvelleVille) {
    setVille(nouvelleVille)
    recupererMeteo(nouvelleVille)
  }

  // Retourne un fond Tailwind selon la condition météologique
  function obtenirFondPage() {
    if (!donnees) return 'from-blue-500 to-violet-600'
    const condition = donnees.weather[0].main.toLowerCase()
    if (condition.includes('rain'))    return 'from-gray-700 to-blue-900'
    if (condition.includes('cloud'))   return 'from-gray-500 to-gray-700'
    if (condition.includes('snow'))    return 'from-blue-200 to-blue-400'
    if (condition.includes('thunder')) return 'from-gray-800 to-purple-900'
    if (condition.includes('clear'))   return 'from-orange-400 to-blue-500'
    return 'from-blue-500 to-violet-600'
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${obtenirFondPage()} flex flex-col items-center justify-center py-10 px-4 transition-all duration-1000`}>

      {/* Titre */}
      <h1 className="text-4xl font-bold text-white mb-2">
        🌤️ Météo
      </h1>
      <p className="text-white text-opacity-70 mb-8">
        Recherchez n'importe quelle ville dans le monde
      </p>

      {/* Barre de recherche */}
      <RechercheVille onRechercher={gererRecherche} />

      {/* Zone de contenu — selon l'état actuel */}
      <div className="mt-8 w-full flex justify-center">

        {/* Chargement en cours */}
        {chargement && <EtatChargement />}

        {/* Message d'erreur */}
        {erreur && !chargement && (
          <div className="bg-red-500 bg-opacity-20 border border-red-400 border-opacity-50 rounded-2xl p-6 max-w-md w-full text-center">
            <p className="text-3xl mb-3">😕</p>
            <p className="text-white font-medium">{erreur}</p>
            <button
              onClick={() => recupererMeteo(ville)}
              className="mt-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-2 rounded-xl transition-all duration-200"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Affiche la Carte Météo si les données sont bien recu et qu'il n'y à pas d'erreur */}
        {donnees && !chargement && !erreur && (
          <CarteMeteo donnees={donnees} />
        )}

      </div>

    </div>
  )
}

export default App