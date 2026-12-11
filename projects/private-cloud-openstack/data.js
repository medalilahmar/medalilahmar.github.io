/* Page Private Cloud — OpenStack. Contenu issu du CV + images du dossier images/.
   Les points marqués « à vérifier » sont déduits des noms de fichiers : corrige-les si besoin. */
window.PROJECT={
  category:{en:"Infrastructure project",fr:"Projet d’infrastructure"},
  title:"Private Cloud — OpenStack",
  summary:{en:"A highly available private cloud built on OpenStack, running containerized applications on Kubernetes, automated with Ansible and monitored with Prometheus and Grafana.",fr:"Un cloud privé haute disponibilité construit sur OpenStack, qui exécute des applications conteneurisées sur Kubernetes, automatisé avec Ansible et supervisé avec Prometheus et Grafana."},
  tags:["OpenStack","Kubernetes","Docker","Ansible","Prometheus","Grafana"],
  links:{repo:"",demo:"",report:""},   // ← URL exacte du dépôt
  role:{en:"",fr:""},     // ex : {en:"Academic project — ESPRIT",fr:"Projet académique — ESPRIT"}
  period:"",             // ex : "2025"
  overview:{
    en:"This project is a private cloud built on OpenStack. Instead of renting servers from a public provider, the infrastructure — compute, network and storage — is deployed and managed on our own, which gives full control over resources.\n\nOn top of it, a Kubernetes cluster runs applications packaged with Docker, designed for high availability so that services keep running even if a component fails. The whole environment is automated with Ansible (infrastructure as code) and observed with Prometheus and Grafana.",
    fr:"Ce projet est un cloud privé construit sur OpenStack. Au lieu de louer des serveurs chez un fournisseur public, l’infrastructure — calcul, réseau et stockage — est déployée et gérée en interne, ce qui donne un contrôle complet sur les ressources.\n\nAu-dessus, un cluster Kubernetes exécute des applications packagées avec Docker, conçues pour la haute disponibilité afin que les services restent disponibles même si un composant tombe en panne. L’ensemble est automatisé avec Ansible (infrastructure as code) et supervisé avec Prometheus et Grafana."
  },
  objectives:[
    {en:"Build a private cloud with OpenStack, with full control over compute, network and storage",fr:"Construire un cloud privé avec OpenStack, avec un contrôle complet du calcul, du réseau et du stockage"},
    {en:"Keep applications available through a highly available Kubernetes cluster",fr:"Garder les applications disponibles grâce à un cluster Kubernetes haute disponibilité"},
    {en:"Automate the deployment with Ansible so the environment is reproducible",fr:"Automatiser le déploiement avec Ansible pour obtenir un environnement reproductible"},
    {en:"Monitor the infrastructure with Prometheus and Grafana",fr:"Superviser l’infrastructure avec Prometheus et Grafana"}
  ],
  architecture:{
    text:{
      en:"Simplified view of the platform: OpenStack provides the infrastructure, Kubernetes runs the containerized applications on top of it, Ansible automates the setup, and Prometheus and Grafana monitor everything.",
      fr:"Vue simplifiée de la plateforme : OpenStack fournit l’infrastructure, Kubernetes exécute les applications conteneurisées par-dessus, Ansible automatise la mise en place, et Prometheus et Grafana supervisent l’ensemble."
    },
    image:"images/architecture.svg",
    alt:{en:"Simplified architecture of the private cloud",fr:"Architecture simplifiée du cloud privé"}
  },
  steps:[
    {en:"OpenStack provides the cloud foundation: compute, network and storage resources, managed from the Horizon dashboard.",fr:"OpenStack fournit les fondations du cloud : ressources de calcul, de réseau et de stockage, gérées depuis le tableau de bord Horizon."},
    {en:"A Kubernetes cluster is deployed on this infrastructure to orchestrate containers and keep applications available.",fr:"Un cluster Kubernetes est déployé sur cette infrastructure pour orchestrer les conteneurs et garder les applications disponibles."},
    {en:"Applications are packaged with Docker and deployed on the cluster (for example the Nexus Gaming platform).",fr:"Les applications sont packagées avec Docker et déployées sur le cluster (par exemple la plateforme Nexus Gaming)."},
    {en:"Ansible automates provisioning and configuration, so the environment can be rebuilt consistently.",fr:"Ansible automatise le provisionnement et la configuration, pour reconstruire l’environnement de façon identique."},
    {en:"Prometheus collects metrics and Grafana displays them in dashboards to monitor the infrastructure.",fr:"Prometheus collecte les métriques et Grafana les affiche dans des tableaux de bord pour superviser l’infrastructure."}
  ],
  results:[
    {en:"High-availability deployment on OpenStack",fr:"Déploiement haute disponibilité sur OpenStack"},
    {en:"Containerized applications orchestrated by Kubernetes",fr:"Applications conteneurisées orchestrées par Kubernetes"},
    {en:"Infrastructure as code with Ansible",fr:"Infrastructure as code avec Ansible"},
    {en:"Monitoring with Prometheus and Grafana",fr:"Supervision avec Prometheus et Grafana"}
  ],
  screenshots:[
    {src:"images/openstack_hozrizon_overview.jpg",caption:{en:"OpenStack Horizon dashboard — overview",fr:"Tableau de bord OpenStack Horizon — vue d’ensemble"}},
    {src:"images/openstack_service_list.jpg",caption:{en:"OpenStack services list",fr:"Liste des services OpenStack"}},
    {src:"images/pods_infra.jpg",caption:{en:"Kubernetes pods running on the infrastructure",fr:"Pods Kubernetes en cours d’exécution sur l’infrastructure"}},
    {src:"images/nexus_app_deployment.jpg",caption:{en:"Nexus Gaming application deployed on the cluster",fr:"Application Nexus Gaming déployée sur le cluster"}},
    {src:"images/monitoring_infra.jpg",caption:{en:"Infrastructure monitoring",fr:"Supervision de l’infrastructure"}}
  ],
  learnings:[]
};