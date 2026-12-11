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
  architecture:{text:{en:"",fr:""},image:"",alt:{en:"",fr:""}},   // schéma : image:"images/architecture.png"
  steps:[],
  results:[
    {en:"Multi-project CI/CD pipeline (GitHub Actions) with SAST, SCA and DAST (Semgrep, Snyk, OWASP ZAP) and an automatic security gate: security feedback in under 8 minutes per deployment",fr:"Pipeline CI/CD multi-projets (GitHub Actions) avec analyses SAST, SCA et DAST (Semgrep, Snyk, OWASP ZAP) et security gate automatique : retour de sécurité en moins de 8 min par déploiement"},
    {en:"Risk-scoring model built by stacking (Random Forest, XGBoost, LightGBM): weighted F1-score above 87%, with SHAP explainability",fr:"Modèle de scoring de risque par stacking (Random Forest, XGBoost, LightGBM) : F1-score pondéré > 87 %, avec explicabilité SHAP"},
    {en:"Secure API (FastAPI, JWT/RBAC) and a React/TypeScript dashboard using a local LLM (Ollama) to suggest fixes",fr:"API sécurisée (FastAPI, JWT/RBAC) et dashboard React/TypeScript avec LLM local (Ollama) pour suggérer des correctifs"},
    {en:"Kubernetes/k3s infrastructure deployed with Ansible and monitored with Prometheus, Grafana and Loki",fr:"Infrastructure Kubernetes/k3s déployée via Ansible et supervisée par Prometheus, Grafana et Loki"}
  ],
  screenshots:[],   // ex : [{src:"images/dashboard.png",caption:{en:"Risk dashboard",fr:"Tableau de bord des risques"}}]
  learnings:[]
};
