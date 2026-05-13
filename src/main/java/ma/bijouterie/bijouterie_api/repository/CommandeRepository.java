package ma.bijouterie.bijouterie_api.repository;

import ma.bijouterie.bijouterie_api.entity.Commande;
import ma.bijouterie.bijouterie_api.entity.Commande.Statut;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CommandeRepository extends JpaRepository<Commande, Long> {

    // Par statut
    List<Commande> findByStatut(Statut statut);

    // Par client
    List<Commande> findByClientId(Long clientId);

    // Par période
    List<Commande> findByDateCreationBetween(LocalDateTime debut, LocalDateTime fin);

    // Chiffre d'affaires mensuel
    @Query("SELECT MONTH(c.dateCreation), YEAR(c.dateCreation), SUM(c.total) " +
           "FROM Commande c WHERE c.statut != 'ANNULEE' " +
           "GROUP BY YEAR(c.dateCreation), MONTH(c.dateCreation) " +
           "ORDER BY YEAR(c.dateCreation), MONTH(c.dateCreation)")
    List<Object[]> findChiffreAffairesMensuel();

    // Nombre commandes par mois
    @Query("SELECT MONTH(c.dateCreation), COUNT(c) FROM Commande c GROUP BY MONTH(c.dateCreation)")
    List<Object[]> findNombreCommandesParMois();
}
