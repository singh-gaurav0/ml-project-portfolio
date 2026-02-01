'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import HousePricePredictor from '@/components/HousePricePredictor';

const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function HousePricePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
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

      {/* Hero Section */}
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
              backgroundImage: 'url(/images/house-price.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            House Price Prediction
          </h1>
          <p className="text-xl text-muted-foreground">
            An end-to-end machine learning system that predicts house prices,
            provides confidence intervals, and explains feature-level impact
            using interpretable regression models.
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
<HousePricePredictor/>
</motion.div>
</section>
      {/* Content */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto space-y-16">

          {/* Problem Overview */}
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
              House price prediction is a supervised regression problem where the
              objective is to estimate a property’s market value based on its
              structural attributes, quality indicators, and surrounding context.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              This project focuses on building a production-ready and interpretable
              solution that not only predicts prices but also explains why a
              prediction was made and how confident the model is in that estimate.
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
                  <li>• 14,600+ total records</li>
                  <li>• 80% training / 20% testing split</li>
                  <li>• Mix of numeric & binary features</li>
                  <li>• Continuous price target</li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-primary uppercase mb-2">
                  Feature Categories
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Structural (area, rooms, floors)</li>
                  <li>• Quality & condition indicators</li>
                  <li>• Renovation & age-based features</li>
                  <li>• Proximity-based metrics</li>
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
                    Data Preprocessing
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Missing values handled using median and most-frequent
                    imputation, followed by feature scaling using
                    StandardScaler via a ColumnTransformer pipeline.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-gradient-to-b from-primary to-accent rounded" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Feature Engineering
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Domain-driven features such as house age and years since
                    renovation were derived from raw year-based columns.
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
                    Linear Regression and Ridge Regression models were trained
                    using a log-transformed target variable to improve stability
                    and generalization.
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
                    Model performance evaluated using MAE, RMSE, and R² metrics,
                    along with residual analysis on unseen test data.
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
              Explainability & Confidence
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Feature Contribution
                </h3>
                <p className="text-sm text-muted-foreground">
                  Model coefficients are used to explain how each input feature
                  contributes positively or negatively to the predicted price.
                  This provides transparent, interpretable insights for each
                  prediction.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">
                  Confidence Intervals
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Each prediction includes a 95% confidence interval computed
                  using the model’s residual error in log space.
                </p>

                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Example Prediction
                  </p>
                  <p className="text-lg text-primary font-bold">$586,235</p>
                  <p className="text-xs text-muted-foreground">
                    Range: $366,251 – $938,348 (95% confidence)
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
