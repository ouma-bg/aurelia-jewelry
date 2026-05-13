package ma.bijouterie.bijouterie_api.repository;

import ma.bijouterie.bijouterie_api.entity.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProduitRepository extends JpaRepository<Produit, Long> {

    // Filtrer par catégorie
    List<Produit> findByCategorie(String categorie);

    // Filtrer par matière
    List<Produit> findByMatiere(String matiere);

    // Filtrer actif/inactif
    List<Produit> findByActif(Boolean actif);

    // Filtrer par catégorie ET actif
    List<Produit> findByCategorieAndActif(String categorie, Boolean actif);

    // Fourchette de prix
    List<Produit> findByPrixBetween(BigDecimal min, BigDecimal max);

    // Stock critique
    List<Produit> findByStockLessThanEqual(Integer seuil);

    // Recherche par nom
    List<Produit> findByNomContainingIgnoreCase(String nom);

    // Produits les plus vendus (stats)
    @Query("SELECT p.nom, SUM(l.quantite) as total FROM LigneCommande l JOIN l.produit p GROUP BY p.id ORDER BY total DESC")
    List<Object[]> findProduitsLesPlusVendus();
}
