package ma.bijouterie.bijouterie_api.service;

import ma.bijouterie.bijouterie_api.entity.*;
import ma.bijouterie.bijouterie_api.entity.Commande.Statut;
import ma.bijouterie.bijouterie_api.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CommandeService {

    @Autowired
    private CommandeRepository commandeRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ProduitRepository produitRepository;

    // ========== CRUD ==========

    public List<Commande> findAll() {
        return commandeRepository.findAll();
    }

    public Optional<Commande> findById(Long id) {
        return commandeRepository.findById(id);
    }

    @Transactional
    public Commande creerCommande(Long clientId, List<Long> produitIds, List<Integer> quantites) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));

        Commande commande = new Commande(client);
        commande = commandeRepository.save(commande);

        BigDecimal total = BigDecimal.ZERO;

        for (int i = 0; i < produitIds.size(); i++) {
            Produit produit = produitRepository.findById(produitIds.get(i))
                    .orElseThrow(() -> new RuntimeException("Produit non trouvé"));

            int qte = quantites.get(i);

            if (produit.getStock() < qte) {
                throw new RuntimeException("Stock insuffisant pour : " + produit.getNom());
            }

            LigneCommande ligne = new LigneCommande(commande, produit, qte);
            total = total.add(ligne.getSousTotal());

            // Décrémenter le stock
            produit.setStock(produit.getStock() - qte);
            produitRepository.save(produit);
        }

        commande.setTotal(total);
        return commandeRepository.save(commande);
    }

    public Commande changerStatut(Long id, Statut statut) {
        Commande commande = commandeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée"));
        commande.setStatut(statut);
        return commandeRepository.save(commande);
    }

    // ========== FILTRES ==========

    public List<Commande> findByStatut(Statut statut) {
        return commandeRepository.findByStatut(statut);
    }

    public List<Commande> findByClient(Long clientId) {
        return commandeRepository.findByClientId(clientId);
    }

    public List<Commande> findByPeriode(LocalDateTime debut, LocalDateTime fin) {
        return commandeRepository.findByDateCreationBetween(debut, fin);
    }

    // ========== STATS ==========

    public List<Object[]> getChiffreAffairesMensuel() {
        return commandeRepository.findChiffreAffairesMensuel();
    }

    public List<Object[]> getNombreCommandesParMois() {
        return commandeRepository.findNombreCommandesParMois();
    }
}
