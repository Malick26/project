#!/bin/sh
# Attendre que la base de données soit prête
echo "⏳ En attente de la base de données..."

until nc -z db 5432; do
  sleep 1
done

echo "✅ Base de données prête !"

# Lancer les migrations et le serveur
python manage.py migrate
exec "$@"
