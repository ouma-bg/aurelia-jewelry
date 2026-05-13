package ma.bijouterie.bijouterie_api.controller;

import ma.bijouterie.bijouterie_api.entity.Commande;
import ma.bijouterie.bijouterie_api.entity.Commande.Statut;
import ma.bijouterie.bijouterie_api.service.CommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/commandes")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:3000"})
public class CommandeController {

    @Autowired
    private CommandeService commandeService;

    @GetMapping
    public List<Commande> getAll() {
        return commandeService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Commande> getById(@PathVariable Long id) {
        return commandeService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/commandes
    // Body: { "clientId": 1, "produitIds": [1, 2], "quantites": [1, 2] }
    @PostMapping
    public ResponseEntity<?> creer(@RequestBody Map<String, Object> body) {
        try {
            Long clientId = Long.valueOf(body.get("clientId").toString());
            List<Long> produitIds = ((List<?>) body.get("produitIds"))
                    .stream().map(o -> Long.valueOf(o.toString())).toList();
            List<Integer> quantites = ((List<?>) body.get("quantites"))
                    .stream().map(o -> Integer.valueOf(o.toString())).toList();

            Commande commande = commandeService.creerCommande(clientId, produitIds, quantites);
            return ResponseEntity.ok(commande);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // PATCH /api/commandes/1/statut?statut=LIVREE
    @PatchMapping("/{id}/statut")
    public Commande changerStatut(@PathVariable Long id, @RequestParam Statut statut) {
        return commandeService.changerStatut(id, statut);
    }

    @GetMapping("/statut/{statut}")
    public List<Commande> getByStatut(@PathVariable Statut statut) {
        return commandeService.findByStatut(statut);
    }

    @GetMapping("/client/{clientId}")
    public List<Commande> getByClient(@PathVariable Long clientId) {
        return commandeService.findByClient(clientId);
    }

    // GET /api/commandes/stats/ca-mensuel
    @GetMapping("/stats/ca-mensuel")
    public List<Object[]> getCaMensuel() {
        return commandeService.getChiffreAffairesMensuel();
    }

    // GET /api/commandes/stats/par-mois
    @GetMapping("/stats/par-mois")
    public List<Object[]> getParMois() {
        return commandeService.getNombreCommandesParMois();
    }
}
