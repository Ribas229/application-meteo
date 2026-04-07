import DetailMeteo from "../DetailMeteo/DetailMeteo";

//Cette fonction obtenirDegradé retourne une classe Tailwind de dégradé selon la condition météo 
function obtenirDegradé(condition){
    const c = condition.toLowerCase()
    if(c.includes('rain') || c.includes('drizzle')){
        return 'from-gray-700 to-blue-900' // pluie — sombre et bleu
    }

    if(c.includes('cloud')){
        return 'from-gray-500 to-gray-700' // nuageux — gris
    }

    if(c.includes('snow')){
        return 'from-blue-200 to-blue-400' // neige — bleu clair
    }

    if(c.includes('thunder')){
        return 'from-gray-800 to-purple-900' // orage — sombre et violet
    }

    if(c.includes('clear')){
        return 'from-orange-400 to-blue-500' // ciel dégagé — chaud
    }
    return 'from-blue-500 to-violet-600' //par défaut
}

//Cette fonction convertit la direction du vent en degrés en point cardinal
function obtenirDirectionVent(degres) {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO']
    return directions[Math.round(degres / 45) % 8 ]
}

// Cette fonction affiche toutes les informations météo d'une ville

function CarteMeteo({ donnees }){
    const {
        name, //nom de la ville 
        main, // température + humidité + pression 
        weather, //condition météo et description
        wind, //vitesse et direction du vent
        sys, //pays 
        visibility // visibilité en mètres
    } = donnees

    const condition = weather[0].main
    const description = weather[0].description
    const iconeUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`

    const degrade = obtenirDegradé(condition)

    // Permet d'arrondir la température à l'entier
    const temperature = Math.round(main.temp)
    const ressenti = Math.round(main.feels_like)

    return(
        <div className={`bg-gradient-to-br ${degrade} rounded-3xl p-8 w-full max-w-md shadow-2xl`}>
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-white">
                    {name}, {sys.country}
                </h2>
                <p className="text-white text-opacity-70 capitalize mt-1">
                    {description}
                </p>
            </div>
            <div className="flex items-center justify-center gap-4 mb-6">
                 <img src={iconeUrl} alt={description} className="w-24 h-24"/>
                 <div>
                    <div className="text-7xl font-bold text-white">
                        {temperature}°
                    </div>
                    <div className="text-white text-opacity-60 text-sm">
                        {ressenti}°C
                    </div>
                 </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
                <DetailMeteo
                icone="💧" valeur={`${main.humidity}%`} label="Humidité"/>
                <DetailMeteo
                icone="💨" valeur={`${Math.round(wind.speed * 3.6)} km/h ${obtenirDirectionVent(wind.deg)}`} label="Vent"/>
                <DetailMeteo
                icone="👁️" valeur={`${(visibility / 1000).toFixed(1)} km`} label="Visibilité"/>
                <DetailMeteo
                icone="🌡️" valeur={`${main.pressure} hPa`} label="Pression"/>
                

            </div>
        </div>
        
    )

}

export default CarteMeteo