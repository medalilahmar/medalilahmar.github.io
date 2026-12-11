/* Page InvisiThreat — contenu issu du CV. Une section vide n'apparaît pas sur la page. */
window.PROJECT={
  category:{en:"Final-year project",fr:"Projet de fin d’études"},
  title:"InvisiThreat DevSecOps-IA",
  summary:{en:"A DevSecOps platform that uses AI to automate the detection, prioritization and remediation of application vulnerabilities.",fr:"Plateforme DevSecOps qui automatise, grâce à l’IA, la détection, la priorisation et la correction des vulnérabilités applicatives."},
  tags:["GitHub Actions","Semgrep","Snyk","OWASP ZAP","DefectDojo","FastAPI","React","Ollama","Kubernetes","Ansible","Prometheus","Grafana"],
  links:{
    repo:"",   // ← colle ici l'URL EXACTE du dépôt, ex : "https://github.com/medalilahmar/NOM-DU-DEPOT"
    demo:"",
    report:""  // optionnel : ex "rapport.pdf"
  },
  role:{en:"PFE intern — DevSecOps & AI engineering, Mobelite Labs (Tunis)",fr:"Stagiaire PFE — Ingénierie DevSecOps & IA, Mobelite Labs (Tunis)"},
  period:{en:"Feb – Aug 2026",fr:"Fév – Août 2026"},
  overview:{
    en:"I designed and deployed InvisiThreat, a DevSecOps platform that automates how vulnerabilities are detected, prioritized and fixed, using AI at each step of the process.",
    fr:"J’ai conçu et déployé InvisiThreat, une plateforme DevSecOps qui automatise la détection, la priorisation et la correction des vulnérabilités, avec de l’IA à chaque étape."
  },
  objectives:[
    {en:"Automatically detect vulnerabilities in every deployment",fr:"Détecter automatiquement les vulnérabilités à chaque déploiement"},
    {en:"Prioritize them with a risk-scoring model",fr:"Les prioriser grâce à un modèle de scoring de risque"},
    {en:"Suggest fixes to developers with AI assistance",fr:"Proposer des correctifs aux développeurs avec l’aide de l’IA"}
  ],
  architecture:{
    text:{en:"Global architecture of the InvisiThreat platform.",fr:"Architecture globale de la plateforme InvisiThreat."},
    image:"images/architecture_global.png",
    alt:{en:"InvisiThreat global architecture diagram",fr:"Schéma de l’architecture globale d’InvisiThreat"}
  },
  steps:[],
  results:[
    {en:"Multi-project CI/CD pipeline (GitHub Actions) with SAST, SCA and DAST (Semgrep, Snyk, OWASP ZAP) and an automatic security gate: security feedback in under 8 minutes per deployment",fr:"Pipeline CI/CD multi-projets (GitHub Actions) avec analyses SAST, SCA et DAST (Semgrep, Snyk, OWASP ZAP) et security gate automatique : retour de sécurité en moins de 8 min par déploiement"},
    {en:"Risk-scoring model built by stacking (Random Forest, XGBoost, LightGBM): weighted F1-score above 87%, with SHAP explainability",fr:"Modèle de scoring de risque par stacking (Random Forest, XGBoost, LightGBM) : F1-score pondéré > 87 %, avec explicabilité SHAP"},
    {en:"Secure API (FastAPI, JWT/RBAC) and a React/TypeScript dashboard using a local LLM (Ollama) to suggest fixes",fr:"API sécurisée (FastAPI, JWT/RBAC) et dashboard React/TypeScript avec LLM local (Ollama) pour suggérer des correctifs"},
    {en:"Kubernetes/k3s infrastructure deployed with Ansible and monitored with Prometheus, Grafana and Loki",fr:"Infrastructure Kubernetes/k3s déployée via Ansible et supervisée par Prometheus, Grafana et Loki"}
  ],
  screenshots:[
    {src:"images/dashboard_overview.png",caption:{en:"Dashboard overview",fr:"Vue d’ensemble du tableau de bord"}},
    {src:"images/findings_list_ai_score.png",caption:{en:"Findings list with AI risk score",fr:"Liste des vulnérabilités avec score de risque IA"}},
    {src:"images/finding_detail_page.png",caption:{en:"Finding detail page",fr:"Page de détail d’une vulnérabilité"}},
    {src:"images/finding_jira_llm.png",caption:{en:"Finding with Jira and LLM assistance",fr:"Vulnérabilité avec Jira et assistance du LLM"}},
    {src:"images/autofix.png",caption:{en:"Automatic fix suggestion",fr:"Suggestion de correctif automatique"}},
    {src:"images/autofix_pull_request.png",caption:{en:"Automatic fix proposed as a pull request",fr:"Correctif automatique proposé via une pull request"}},
    {src:"images/pipeline_run_overview.png",caption:{en:"CI/CD pipeline run overview",fr:"Vue d’ensemble d’une exécution du pipeline CI/CD"}},
    {src:"images/defectdojo_products.png",caption:{en:"DefectDojo products",fr:"Produits dans DefectDojo"}},
    {src:"images/profile_page.png",caption:{en:"User profile page",fr:"Page de profil utilisateur"}}
  ],
  learnings:[]
};