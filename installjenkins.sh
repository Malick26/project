#!/bin/bash

# Lancer Jenkins avec Docker
docker run -d \
  --name jenkins \
  -p 8080:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  jenkins/jenkins:lts

echo "Jenkins est lancé sur http://localhost:8080"
echo "Pour récupérer le mot de passe initial, exécutez :"
echo "docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword"
