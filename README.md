
# Student Learning Dashboard

This repository contains:
- Synthetic dataset (`synthetic_students.csv`)
- Jupyter Notebook (`student_analysis_notebook.ipynb`) with EDA, modeling, and clustering
- A Next.js dashboard scaffold (`nextjs_dashboard/`) that visualizes the data (Bar, Scatter, Radar) and provides a searchable table.
- Trained model pickles for quick loading (`rf_model.pkl`, `lin_model.pkl`, `kmeans_model.pkl`)

## How to run the notebook
1. Install dependencies: `pip install pandas scikit-learn matplotlib notebook nbformat`
2. Open the notebook: `jupyter notebook student_analysis_notebook.ipynb` and run cells.

## How to run the Next.js dashboard locally
1. `cd nextjs_dashboard`
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. Open `http://localhost:3000`

## Deployment to Vercel
1. Create a GitHub repo and push the `nextjs_dashboard` folder.
2. Connect the repo to Vercel and deploy. Ensure `public/synthetic_students.csv` is included.
3. The app will be available at the Vercel-provided domain.

## Key findings (brief)
- Assessment score correlates positively with comprehension, attention, focus and retention.
- Random Forest achieved R2 ~ 0.598 (test), Linear Regression R2 ~ 0.638 — Random Forest performs better.
- KMeans found 3 clusters representing different learning personas (high-skill, medium-skill, low-skill groups).

