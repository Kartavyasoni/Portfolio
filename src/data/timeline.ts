/**
 * Compact journey timeline — previewed on home, full version on /about.
 * `kind` drives the node color/label (education / experience / leadership).
 */
export type TimelineKind = 'education' | 'experience' | 'leadership';

export type TimelineEntry = {
  kind: TimelineKind;
  period: string;
  title: string;
  org: string;
  summary: string;
  /** Longer bullet list shown on the full About-page timeline. */
  highlights?: string[];
  /** Tools named in the highlights, shown as chips on the About-page timeline. */
  stack?: string[];
  /** Show in the compact home preview. */
  featured?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    kind: 'experience',
    period: 'Feb 2026 — Present',
    title: 'AI Data Scientist',
    org: 'The Allstate Corporation · USA',
    summary:
      'Building claims-routing models and Generative AI tooling for insurance operations, with leakage-safe training data and human-in-the-loop validation.',
    highlights: [
      'Improved macro-averaged claims-routing recall by 12% relative to rules on an out-of-time holdout by engineering severity, documentation, dispute, and workload features.',
      'Built reassignment training datasets covering ~150,000 claims per month from policy, loss, and customer-contact records. Used only fields available at rerouting to prevent leakage from later repairs and payments.',
      'Cut median manual review time by 18% versus the existing workflow with an Azure OpenAI retrieval prototype that summarized claim notes and surfaced relevant policy guidance.',
      'Tuned XGBoost and LightGBM classifiers and used SHAP to show reviewers which claim characteristics drove adjuster-assignment recommendations.',
      'Improved consistency of draft customer messages with prompt templates, factual checks, and PII masking while keeping adjusters responsible for the final message.',
      'Tracked experiments and registered models in Azure Machine Learning and MLflow. Documented results, limitations, and reviewer approvals ahead of controlled pilot testing.',
    ],
    stack: ['XGBoost', 'LightGBM', 'SHAP', 'Azure OpenAI', 'Azure Machine Learning', 'MLflow'],
    featured: true,
  },
  {
    kind: 'education',
    period: 'Aug 2024 — May 2026',
    title: 'M.S. Computer Science',
    org: 'Florida Atlantic University · USA',
    summary: 'GPA 3.96. Focused on machine learning, applied statistics, and data systems.',
    featured: true,
  },
  {
    kind: 'experience',
    period: 'Jan 2022 — Jun 2024',
    title: 'Data Scientist',
    org: 'Mphasis · India',
    summary:
      'Built transaction-monitoring and fraud detection systems over card payments, lifting confirmed-fraud recall by 16% while cutting false-positive alerts by 13%.',
    highlights: [
      'Raised confirmed-fraud recall by 16% over legacy rules using Random Forest, Isolation Forest, class weighting, and threshold optimization.',
      'Cut false-positive alerts by 13% versus the prior workflow across three monthly review cycles by tuning decision thresholds for each segment.',
      'Built fraud-monitoring datasets in PySpark and Spark SQL from card payments, merchant activity, device signals, and account histories to support transaction-risk analysis.',
      'Helped fraud analysts identify coordinated activity and emerging payment-risk patterns through velocity checks, merchant clustering, and transaction sequence analysis.',
      'Prevented leakage by excluding post-investigation fields, validating on out-of-time data, and fitting preprocessing only within cross-validation folds.',
      'Scheduled fraud batch scoring with Airflow, Docker, AWS, and REST APIs to support repeatable detection, versioned releases, and controlled production support.',
      'Built Power BI dashboards for weekly reviews with risk and operations teams, tracking alert volumes, fraud trends, investigator outcomes, and model stability.',
    ],
    stack: [
      'PySpark',
      'Spark SQL',
      'Random Forest',
      'Isolation Forest',
      'Apache Airflow',
      'Docker',
      'AWS',
      'Power BI',
    ],
    featured: true,
  },
  {
    kind: 'education',
    period: 'Aug 2020 — May 2024',
    title: 'B.E. Computer Engineering',
    org: 'Gujarat Technological University · India',
    summary: 'GPA 3.70. Foundations in algorithms, databases, and software engineering.',
  },
];
