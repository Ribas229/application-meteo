import { useState } from "react";

function RechercheVille( {onRechercher} ) {
    // cette const représente ce que l'utilisateur est en train de saisir 
    const [ville, setVille] = useState('')

    function gererSoumission(e){
        //Ceci empêche le rechargement de la page
        e.preventDefault()
        
        //.trim supprime les espaces au début et à la fin 
        if(!ville.trim()) return
        
        //Envoi la ville au composant parent (à App.jsx)
        onRechercher(ville.trim())

        //ceci permet de vidé le champ après la soumission
        setVille('')
    }

    return(
        <form onSubmit={gererSoumission} className="flex gap-3 w-full max-w-md">
            <input
            type="text"
            value={ville}
            onChange={(e) => setVille(e.target.value)} placeholder="Rechercher une ville..."
            className="flex-1 bg-blur bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 rounded-xl px-4 py-3 text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            
            />
            <button type="submit" className="bg-white bg-opacity-20 hover:bg-opacity-30 border border-white border-opacity-30 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200">
                🔍
            </button>
        </form>
    )
}

export default RechercheVille