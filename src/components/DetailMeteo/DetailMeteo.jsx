//cette fonction affiche le détail météo sous la forme de carte

function DetailMeteo({ icone, valeur, label }) {
    return(
        <div className="flex flex-col items-center gap-1 bg-white bg-opacity-10 rounded-xl p-4">
            <span className="text-2xl">{icone}</span>
            <span className="text-black font-bold text-lg">{valeur}</span>
            <span className="text-bold text-opacity-70 text-xs uppercase tracking-wider">{label}</span>
            
        </div>
    )
}

export default DetailMeteo