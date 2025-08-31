# 1. Utiliser l'image Python officielle
FROM python:3.12-slim

# Installer netcat pour attendre la DB
RUN apt-get update && apt-get install -y netcat-openbsd

# 2. Définir le répertoire de travail
WORKDIR /app

# 3. Copier les fichiers
COPY requirements.txt /app/

# 4. Installer les dépendances
RUN pip install --no-cache-dir -r requirements.txt \
    && pip install flake8
# 5. Copier tout le projet
COPY . /app/

# 6. Exposer le port
EXPOSE 8000

# 7. Commande de démarrage
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
