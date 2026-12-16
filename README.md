# CAFID Clubhouse Manager — compilation APK avec GitHub Actions

Ce dépôt est une enveloppe Android Capacitor qui affiche le site CAFID publié :
https://cafid-clubhouse-manager.lovable.app

L'application Android utilise donc la version en ligne. Une connexion Internet est nécessaire. Les données restent dans les services actuellement utilisés par le site (notamment Supabase) : ce dépôt ne migre, ne copie et ne supprime aucune donnée.

## Créer le dépôt depuis un téléphone

1. Connectez-vous à https://github.com.
2. Appuyez sur **New repository** et créez un dépôt nommé `cafid-android` (Public ou Private).
3. Dans le dépôt, utilisez **Add file > Upload files**.
4. Téléversez le contenu de ce dossier en conservant les chemins, notamment le dossier `.github/workflows`.
   - Si GitHub mobile ne montre pas les fichiers cachés/dossiers, ouvrez GitHub dans le navigateur en mode **Version pour ordinateur**.
5. Appuyez sur **Commit changes**.
6. Ouvrez l'onglet **Actions** du dépôt. Le workflow **Build CAFID Android APK** doit démarrer automatiquement. Sinon, ouvrez-le et appuyez sur **Run workflow**.
7. Attendez la fin avec une coche verte, ouvrez l'exécution, descendez à **Artifacts**, puis téléchargez `CAFID-Android-debug`.
8. Décompressez l'archive téléchargée : elle contient `app-debug.apk`. Ouvrez ce fichier sur Android pour l'installer. Autorisez l'installation depuis cette source si Android le demande.

## Important

- Ne téléversez PAS le fichier `.env` du projet Lovable dans ce dépôt. L'enveloppe n'en a pas besoin : elle ouvre le site publié.
- Ne publiez jamais de clés privées, mots de passe, clés de service Supabase ou secrets dans GitHub.
- Gardez le site Lovable publié et accessible. L'application Android dépend d'Internet et du site en ligne.
- Ceci génère un APK de test/debug. Pour une publication Play Store ou une distribution officielle avec mises à jour signées, il faudra configurer une clé de signature Android.
- Les fonctions comme caméra/scan QR, téléchargements, impression et liens externes doivent être testées sur un vrai téléphone. Cette première enveloppe ne garantit pas automatiquement toutes les intégrations natives.
