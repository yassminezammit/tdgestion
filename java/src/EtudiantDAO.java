import java.sql.*;
import java.util.*;

public class EtudiantDAO {

    private Connection connection;

    public EtudiantDAO(Connection connection) {
        this.connection = connection;
    }

    // SELECT tous les etudiants
    public List<Etudiant> findAll() throws SQLException {
        List<Etudiant> liste = new ArrayList<>();
        Statement stmt = connection.createStatement();
        ResultSet rs   = stmt.executeQuery("SELECT * FROM etudiants");

        while (rs.next()) {
            liste.add(new Etudiant(
                rs.getInt("id"),
                rs.getString("nom"),
                rs.getString("email"),
                rs.getString("filiere"),
                rs.getDouble("note")
            ));
        }
        return liste;
    }

    // INSERT un etudiant
    public void insert(Etudiant e) throws SQLException {
        PreparedStatement ps = connection.prepareStatement(
            "INSERT INTO etudiants (nom, email, filiere, note) VALUES (?, ?, ?, ?)"
        );
        ps.setString(1, e.getNom());
        ps.setString(2, e.getEmail());
        ps.setString(3, e.getFiliere());
        ps.setDouble(4, e.getNote());
        ps.executeUpdate();
    }

    // DELETE un etudiant
    public void delete(int id) throws SQLException {
        PreparedStatement ps = connection.prepareStatement(
            "DELETE FROM etudiants WHERE id = ?"
        );
        ps.setInt(1, id);
        ps.executeUpdate();
    }
}