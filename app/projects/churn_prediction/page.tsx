'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ChurnPredictor from '@/components/ChurnPredictor';


const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function ChurnPredictionPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* NAV */}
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

      {/* HERO */}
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
              backgroundImage: 'url(/images/churn.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            SaaS Churn Prediction
          </h1>
          <p className="text-xl text-muted-foreground">
            A time-aware machine learning system that predicts whether a SaaS
            customer will churn within 60 days, explains the drivers behind the
            risk, and translates statistical probability into business-level
            decision signals.
          </p>
        </motion.div>
      </section>

      {/* PREDICTOR */}
      <section className="px-4 py-16 md:py-24">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeInVariants}
        >
          <ChurnPredictor />
        </motion.div>
      </section>

      {/* DETAILS */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto space-y-16">

          {/* Problem */}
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
              Customer churn is one of the most critical revenue risks in SaaS.
              The goal is to predict whether an account will churn within the
              next 60 days using subscription history, support behavior, and
              engagement signals.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              This system uses time-based labeling to avoid data leakage and
              ensures predictions reflect real-world forecasting conditions.
            </p>
          </motion.div>

          {/* Dataset */}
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
                  <li>• 500 SaaS accounts</li>
                  <li>• 60-day churn prediction window</li>
                  <li>• Time-based train/test split</li>
                  <li>• ~19% churn rate</li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold text-primary uppercase mb-2">
                  Feature Categories
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Subscription & revenue signals</li>
                  <li>• Upgrade/downgrade patterns</li>
                  <li>• Support workload & satisfaction</li>
                  <li>• Recency & tenure metrics</li>
                </ul>
              </div>

            </div>
          </motion.div>

          {/* ML Pipeline */}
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
                    Time-Based Labeling
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Churn is defined as cancellation occurring within 60 days
                    after a fixed cutoff date. All features are computed strictly
                    before the cutoff to prevent leakage.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Behavioral Feature Engineering
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Derived signals such as downgrade ratio, support intensity,
                    engagement gaps, and subscription recency capture behavioral
                    patterns rather than static totals.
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
                    An XGBoost classifier is trained with regularization and
                    class imbalance handling. Evaluation uses AUC to measure
                    ranking performance.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Explainability */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInVariants}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 transition-colors"
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Explainability & Risk Scoring
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  SHAP Feature Contributions
                </h3>
                <p className="text-sm text-muted-foreground">
                  Each prediction includes top positive and negative drivers
                  using SHAP values, allowing transparent insight into why an
                  account is considered high or low risk.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Business Risk Levels
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Model probability is translated into LOW, MEDIUM, HIGH,
                  or CRITICAL risk tiers to support business intervention
                  strategies.
                </p>

                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Example Output
                  </p>
                  <p className="text-lg text-primary font-bold">
                    67% Churn Probability
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Risk Level: HIGH • Will churn soon: Yes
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
