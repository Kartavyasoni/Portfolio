/**
 * Grouped skill set for the About page.
 * Deliberately unranked — every entry is something used in real work, with no
 * invented proficiency score attached to it.
 */
export type SkillGroup = {
  title: string;
  caption: string;
  skills: string[];
};

// Groups and order mirror the "Technical Skills" section of the resume.
export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming & Data Engineering',
    caption: 'Turning raw, messy records into model-ready signal.',
    skills: [
      'Python',
      'SQL',
      'PySpark',
      'Spark SQL',
      'Pandas',
      'NumPy',
      'Complex Queries',
      'Joins',
      'CTEs',
      'Window Functions',
      'ETL Pipelines',
      'Data Cleaning',
      'Feature Engineering',
      'Missing-Value Treatment',
      'Outlier Analysis',
      'Data Validation',
    ],
  },
  {
    title: 'Machine Learning & Statistics',
    caption: 'Classification, anomaly detection, fraud, credit risk, and forecasting.',
    skills: [
      'Scikit-learn',
      'XGBoost',
      'LightGBM',
      'Random Forest',
      'Logistic Regression',
      'Classification',
      'Anomaly Detection',
      'Fraud Detection',
      'Credit Risk Modeling',
      'Time-Series Forecasting',
      'PCA',
      'K-Means',
      'EDA',
      'GridSearchCV',
    ],
  },
  {
    title: 'Generative AI & LLM Engineering',
    caption: 'RAG, hybrid retrieval, and guardrails that ground LLM answers.',
    skills: [
      'Azure OpenAI',
      'LLMs',
      'RAG',
      'Hybrid Retrieval',
      'Reciprocal Rank Fusion',
      'Prompt Engineering',
      'Vector Embeddings',
      'Sentence Transformers',
      'pgvector',
      'Agentic Workflows',
      'AI Guardrails',
    ],
  },
  {
    title: 'Cloud, Big Data & AI Platforms',
    caption: 'Azure-first, with AWS and Spark for scale.',
    skills: [
      'Microsoft Azure',
      'Azure Machine Learning',
      'Azure Databricks',
      'Apache Spark',
      'AWS S3',
      'AWS EC2',
      'AWS SageMaker',
      'PostgreSQL',
    ],
  },
  {
    title: 'MLOps & Deployment',
    caption: 'Getting models out of notebooks and into production.',
    skills: [
      'MLflow',
      'Model Registry',
      'Experiment Tracking',
      'Apache Airflow',
      'Docker',
      'Kubernetes',
      'FastAPI',
      'REST APIs',
      'CI/CD Pipelines',
      'Git',
      'Batch Scoring',
      'Model Versioning',
    ],
  },
  {
    title: 'Model Evaluation, Monitoring & Responsible AI',
    caption: 'Proving a model works — and that it can be trusted.',
    skills: [
      'SHAP',
      'Cross-Validation',
      'Out-of-Time Validation',
      'Model Calibration',
      'Threshold Optimization',
      'Precision',
      'Recall',
      'F1-Score',
      'ROC-AUC',
      'Model Drift',
      'Fairness Testing',
      'Human-in-the-Loop Validation',
      'PII Protection',
    ],
  },
  {
    title: 'Visualization & Reporting',
    caption: 'Communicating what the data and the models say.',
    skills: [
      'Power BI',
      'Streamlit',
      'Matplotlib',
      'Model Performance Dashboards',
      'Stakeholder Reporting',
    ],
  },
];
