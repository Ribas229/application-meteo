//Le message que l'on apercois lors du chargement en attente de la réponse de l'API

function EtatChargement() {
    return(
        <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white text-lg font-medium"> Chargement de la météo</p>
        </div>
    )
}

{/**animate-spin : une classe Tailwind qui fait tourner un élément en continu. */}

export default EtatChargement