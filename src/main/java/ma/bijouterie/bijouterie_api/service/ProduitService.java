package ma.bijouterie.bijouterie_api.service;

import ma.bijouterie.bijouterie_api.entity.Produit;
import ma.bijouterie.bijouterie_api.repository.ProduitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class ProduitService {

    @Autowired
    private ProduitRepository produitRepository;

    // ========== CRUD ==========

    public List<Produit> findAll() {
        return produitRepository.findAll();
    }

    public Optional<Produit> findById(Long id) {
        return produitRepository.findById(id);
    }

    public Produit save(Produit produit) {
        return produitRepository.save(produit);
    }

    public Produit update(Long id, Produit produit) {
        produit.setId(id);
        return produitRepository.save(produit);
    }

    public void delete(Long id) {
        produitRepository.deleteById(id);
    }

    // ========== FILTRES ==========

    public List<Produit> findByCategorie(String categorie) {
        return produitRepository.findByCategorie(categorie);
    }

    public List<Produit> findByMatiere(String matiere) {
        return produitRepository.findByMatiere(matiere);
    }

    public List<Produit> findByActif(Boolean actif) {
        return produitRepository.findByActif(actif);
    }

    public List<Produit> findByPrix(BigDecimal min, BigDecimal max) {
        return produitRepository.findByPrixBetween(min, max);
    }

    public List<Produit> searchByNom(String nom) {
        return produitRepository.findByNomContainingIgnoreCase(nom);
    }

    // ========== STOCK ==========

    public Produit toggleActif(Long id) {
        Produit p = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé"));
        p.setActif(!p.getActif());
        return produitRepository.save(p);
    }

    public List<Produit> findStockCritique() {
        return produitRepository.findByStockLessThanEqual(5);
    }

    // ========== STATS ==========

    public List<Object[]> getProduitsLesPlusVendus() {
        return produitRepository.findProduitsLesPlusVendus();
    }
}
