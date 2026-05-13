package ma.bijouterie.bijouterie_api.repository;

import ma.bijouterie.bijouterie_api.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {

    Optional<Client> findByEmail(String email);

    List<Client> findByVille(String ville);

    boolean existsByEmail(String email);
}
