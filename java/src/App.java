
import java.sql.*;
import java.util.*;

public class App {

    public static void main(String[] args) throws Exception {
        //charger le driver sql lite
        Class.forName("org.sqlite.JDBC");
        // connexion a la base SQLite
        Connection conn = DriverManager.getConnection(
            "jdbc:sqlite:../api/database/db.sqlite"
        );

        System.out.println("Connexion OK !");

        // utilise le DAO
        EtudiantDAO dao = new EtudiantDAO(conn);

        // affiche tous les etudiants
        List<Etudiant> liste = dao.findAll();
        System.out.println("--- Liste des etudiants ---");
        for (Etudiant e : liste) {
            System.out.println(
                e.getId() + " | " +
                e.getNom() + " | " +
                e.getFiliere() + " | " +
                e.getNote()
            );
        }

        // ajoute un etudiant
        Etudiant nouveau = new Etudiant(0, "Alice", "alice@mail.com", "GL", 15.0);
        dao.insert(nouveau);
        System.out.println("Etudiant ajouté !");

        conn.close();
    }
}