'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from '@/components/project-card';

const projects = [
  {
    id: 'house-price',
    title: 'House Price Prediction',
    subtitle: 'Regression · Interpretable ML · FastAPI',
    image: '/images/house-price.jpg',
    isActive: true,
  
    problemType: 'Regression',
  
    algorithms: [
      'Linear Regression',
      'Ridge Regression'
    ],
  
    features: [
      'Coefficient-based Explainability',
      '95% Confidence Interval',
      'RMSE ≈ 0.30 (log scale)',
      'R² ≈ 0.68 on Test Data',
    ],
  },  
  {
    id: 'salary-prediction',
    title: 'Salary Prediction',
    subtitle: 'Polynomial Regression · Explainable ML · FastAPI',
    image: '/images/house-price.jpg',
    isActive: true,
  
    problemType: 'Regression',
  
    algorithms: [
      'Polynomial Regression (Degree 2)',
      'Ridge Regression'
    ],
  
    features: [
      'Feature-level Impact Explanation',
      '95% Confidence Interval',
      'R² ≈ 0.87 on Test Data',
    ],
  },
  {
    id: 'churn_prediction',
    title: 'SaaS Churn Prediction',
    subtitle: 'Time-Based Modeling · XGBoost · SHAP Explainability',
    image: '/images/house-price.jpg',
    isActive: true,
  
    problemType: 'Classification',
  
    algorithms: [
      'XGBoost Classifier',
      'Time-Based Train/Test Split',
      'Class Imbalance Handling'
    ],
  
    features: [
      '60-Day Churn Forecasting',
      'Behavioral Feature Engineering',
      'SHAP-Based Risk Explanation',
      'Business Risk Scoring (LOW → CRITICAL)',
      'AUC ≈ 0.67 on Test Data'
    ],
  },
  {
    id: 'fraud-detection',
    title: 'Credit Card Fraud Detection',
    subtitle: 'Extreme Class Imbalance · XGBoost · Precision-Recall Optimization',
    image: '/images/house-price.jpg',
    isActive: true,
  
    problemType: 'Classification',
  
    algorithms: [
      'XGBoost (scale_pos_weight)',
      'Stratified Train/Test Split',
      'Threshold Optimization (F1 & Recall)',
      'Precision-Recall Curve Analysis'
    ],
  
    features: [
      '0.17% Fraud Rate Handling (Highly Imbalanced Data)',
      'ROC-AUC ≈ 0.98',
      'PR-AUC ≈ 0.87',
    ],
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 py-20 md:py-32">
        <motion.div
          className="text-center max-w-4xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Machine Learning Projects — End-to-End & Production Ready
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 text-balance">
            Each project includes data preprocessing, model training, explainability, confidence estimation,
            and deployment.
          </p>
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 pb-20 md:pb-32">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          animate={{
            y: [0, -30, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </main>
  );
}
