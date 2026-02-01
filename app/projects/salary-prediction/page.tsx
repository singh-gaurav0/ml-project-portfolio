'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SalaryPredictor from '@/components/SalaryPredictor';


const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function SalaryPredictionPage() {
  return (
    <main className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 py-4 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </nav>

      <section className="px-4 py-16 md:py-24">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeInVariants}
        >
          <div
            className="w-full h-80 md:h-96 rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border/50 mb-8"
            style={{
              backgroundImage: 'url(/images/salary.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Salary Prediction
          </h1>
          <p className="text-xl text-muted-foreground">
            An end-to-end machine learning system that predicts employee salary,
            estimates uncertainty, and explains feature-level impact using
            polynomial regression with regularization.
          </p>
        </motion.div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeInVariants}
        >
          <SalaryPredictor />
        </motion.div>
      </section>

      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto space-y-16">

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInVariants}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 transition-colors"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Problem Overview
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Salary prediction is a supervised regression problem focused on
              estimating an employee’s expected annual compensation based on
              education, experience, job role, and location.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The objective is not only to predict salary accurately, but to
              build a transparent system that explains why a prediction was made
              and how confident the model is in its estimate.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInVariants}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 transition-colors"
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Dataset Description
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-primary uppercase mb-2">
                  Dataset Stats
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 1,000 employee records</li>
                  <li>• 80% training / 20% testing split</li>
                  <li>• Mixed numeric & categorical features</li>
                  <li>• Continuous salary target</li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-primary uppercase mb-2">
                  Feature Categories
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Experience & age-based variables</li>
                  <li>• Education (ordinal)</li>
                  <li>• Job title (categorical)</li>
                  <li>• Location-based adjustments</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInVariants}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 transition-colors"
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Machine Learning Pipeline
            </h2>

            <div className="space-y-5">

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Data Preprocessing
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Numeric features are scaled using StandardScaler, education
                    is ordinally encoded, and job/location fields are one-hot
                    encoded using a ColumnTransformer pipeline.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Polynomial Feature Expansion
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Experience is expanded using second-degree polynomial terms
                    to model non-linear career growth and diminishing returns at
                    senior levels.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Model Training
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Ridge Regression is trained on the transformed feature space
                    to stabilize coefficients and prevent overfitting introduced
                    by polynomial expansion.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Evaluation & Validation
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Performance is evaluated using MAE, RMSE, and R² metrics,
                    alongside residual analysis to quantify uncertainty.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInVariants}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 transition-colors"
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Explainability & Confidence
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Feature Contribution
                </h3>
                <p className="text-sm text-muted-foreground">
                  Each prediction is decomposed into feature-level contributions
                  using learned regression coefficients. This enables transparent
                  interpretation of how education, experience, job role, and
                  location influence salary.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Confidence Intervals
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  A 95% confidence interval is computed using residual standard
                  deviation from test data to estimate prediction uncertainty.
                </p>

                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Example Prediction
                  </p>
                  <p className="text-lg text-primary font-bold">$119,472</p>
                  <p className="text-xs text-muted-foreground">
                    Range: $99,508 – $139,437 (95% confidence)
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
