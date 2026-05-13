package ma.bijouterie.bijouterie_api.controller;

import ma.bijouterie.bijouterie_api.entity.Produit;
import ma.bijouterie.bijouterie_api.service.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/produits")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:3000"})
public class ProduitController {

    @Autowired
    private ProduitService produitService;

    // GET /api/produits
    @GetMapping
    public List<Produit> getAll() {
        return produitService.findAll();
    }

    // GET /api/produits/1
    @GetMapping("/{id}")
    public ResponseEntity<Produit> getById(@PathVariable Long id) {
        return produitService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/produits
    @PostMapping
    public Produit create(@RequestBody Produit produit) {
        return produitService.save(produit);
    }

    // PUT /api/produits/1
    @PutMapping("/{id}")
    public Produit update(@PathVariable Long id, @RequestBody Produit produit) {
        return produitService.update(id, produit);
    }

    // DELETE /api/produits/1
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        produitService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // GET /api/produits/categorie/Colliers
    @GetMapping("/categorie/{categorie}")
    public List<Produit> getByCategorie(@PathVariable String categorie) {
        return produitService.findByCategorie(categorie);
    }

    // GET /api/produits/actifs
    @GetMapping("/actifs")
    public List<Produit> getActifs() {
        return produitService.findByActif(true);
    }

    // GET /api/produits/search?nom=collier
    @GetMapping("/search")
    public List<Produit> search(@RequestParam String nom) {
        return produitService.searchByNom(nom);
    }

    // GET /api/produits/prix?min=100&max=500
    @GetMapping("/prix")
    public List<Produit> getByPrix(@RequestParam BigDecimal min, @RequestParam BigDecimal max) {
        return produitService.findByPrix(min, max);
    }

    // PATCH /api/produits/1/toggle
    @PatchMapping("/{id}/toggle")
    public Produit toggleActif(@PathVariable Long id) {
        return produitService.toggleActif(id);
    }

    // GET /api/produits/stock-critique
    @GetMapping("/stock-critique")
    public List<Produit> getStockCritique() {
        return produitService.findStockCritique();
    }

    // GET /api/produits/stats/plus-vendus
    @GetMapping("/stats/plus-vendus")
    public List<Object[]> getProduitsLesPlusVendus() {
        return produitService.getProduitsLesPlusVendus();
    }
}
