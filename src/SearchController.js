import FormationRepository from './model/FormationRepository.js'

export default{
    async handleSearch(query){
        try{
            // je demande au repository de faire la recherche
            const formations = await FormationRepository.getFormations(query)
            console.log(formations)
        } catch(err){
            console.error("Erreur lors de la recherche :", err)
        }
    }
}
