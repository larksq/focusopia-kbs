# High Probability Bounds for Non-Convex Stochastic Optimization with Momentum

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: High Probability Bounds for Non-Convex Stochastic Optimization with Momentum
- OpenReview: https://openreview.net/forum?id=KirKWFPYJA
- PDF URL: https://openreview.net/pdf/8c299573fd3bddb67bb1e92ac207d313789e70b4.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0011__KirKWFPYJA__high-probability-bounds-for-non-convex-stochastic-optimization-with-momentum.pdf
- Local PDF status: existing (661018 bytes)
- Venue: ICLR 2026 Poster
- Primary area: learning theory
- Authors: Shaojie Li, Pengwei Tang, Bowei Zhu, Yong Liu
- Keywords: Momentum, nonconvex learning, generalization

## TLDR
No TLDR provided.

## Abstract
Stochastic gradient descent with momentum (SGDM) is widely used in machine learning, yet high-probability learning bounds for SGDM in non-convex settings remain scarce. In this paper, we provide high-probability convergence bounds and generalization bounds for SGDM. First, we establish such bounds for the gradient norm in the general non-convex case. The resulting convergence bounds are tighter than existing theoretical results, and the obtained generalization bounds seem to be the first for SGDM. Next, under the Polyak-{\L}ojasiewicz condition, we derive bounds for the function-value error instead of the gradient norm, and the corresponding learning rates are faster than in the general non-convex case. Finally, by additionally assuming a mild Bernstein condition on the gradient, we obtain even sharper generalization bounds whose learning rates can reach $\widetilde{\mathcal{O}}(1/n^2)$ in the low-noise regime, where $n$ is the sample size. Overall, we provide a systematic study of high-probability learning bounds for non-convex SGDM.
