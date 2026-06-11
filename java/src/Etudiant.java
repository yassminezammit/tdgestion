public class Etudiant {

    private int    id;
    private String nom;
    private String email;
    private String filiere;
    private double note;

    public Etudiant(int id, String nom, String email, String filiere, double note) {
        this.id      = id;
        this.nom     = nom;
        this.email   = email;
        this.filiere = filiere;
        this.note    = note;
    }

    public int    getId()      { return id; }
    public String getNom()     { return nom; }
    public String getEmail()   { return email; }
    public String getFiliere() { return filiere; }
    public double getNote()    { return note; }
}