'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import FraudPredictor from '@/components/FraudPredictor';


const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function FraudDetectionPage() {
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
              backgroundImage: 'url(/images/loan.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Credit Card Fraud Detection
          </h1>
          <p className="text-xl text-muted-foreground">
            A highly imbalanced classification system trained on real-world
            transaction data to detect fraudulent credit card activity using
            precision-recall optimization and cost-aware threshold tuning.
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
          <FraudPredictor />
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
              Fraud detection is an extreme class imbalance problem where
              fraudulent transactions represent less than 0.2% of total activity.
              In such scenarios, traditional accuracy metrics become meaningless.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The goal is not to maximize accuracy, but to detect as many fraud
              cases as possible while minimizing false positives that disrupt
              legitimate customers.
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
                  <li>• 284,807 transactions</li>
                  <li>• 492 fraud cases (~0.17%)</li>
                  <li>• 30 numeric features (PCA anonymized)</li>
                  <li>• Highly imbalanced binary classification</li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold text-primary uppercase mb-2">
                  Key Challenge
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Accuracy is misleading</li>
                  <li>• ROC-AUC alone is insufficient</li>
                  <li>• Precision-Recall tradeoff is critical</li>
                  <li>• Threshold selection impacts business cost</li>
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
                    Imbalance Handling
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    The model uses class-weight scaling (`scale_pos_weight`)
                    to compensate for the extreme imbalance between legitimate
                    and fraudulent transactions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Evaluation Strategy
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Performance is evaluated using ROC-AUC and Precision-Recall AUC.
                    PR-AUC is emphasized because it better reflects performance
                    on rare positive classes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Threshold Optimization
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    The decision threshold is optimized for F1-score rather than
                    using the default 0.5 probability cutoff, ensuring a balanced
                    precision-recall tradeoff aligned with business goals.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Business Impact */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInVariants}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-xl p-8 hover:border-primary/50 transition-colors"
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Business Impact & Risk Scoring
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Why Accuracy Doesn’t Matter
                </h3>
                <p className="text-sm text-muted-foreground">
                  A model that predicts "not fraud" for every transaction would
                  achieve over 99.8% accuracy — yet detect zero fraud cases.
                  Therefore, precision, recall, and PR-AUC are the true
                  performance indicators.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Risk-Based Decision Output
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  The model outputs fraud probability and translates it into
                  actionable business decisions such as APPROVE, REVIEW, or BLOCK.
                </p>

                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Example Output
                  </p>
                  <p className="text-lg text-primary font-bold">
                    99.2% Fraud Probability
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Risk Level: CRITICAL • Transaction Blocked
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
