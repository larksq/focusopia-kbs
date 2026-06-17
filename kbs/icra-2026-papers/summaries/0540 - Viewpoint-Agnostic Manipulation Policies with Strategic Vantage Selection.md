---
doc_type: short
full_text: sources/0540 - Viewpoint-Agnostic Manipulation Policies with Strategic Vantage Selection.md
---

# 0540. Viewpoint-Agnostic Manipulation Policies with Strategic Vantage Selection

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Viewpoint-Agnostic Manipulation Policies with Strategic Vantage Selection
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.12261v2
- PDF: https://arxiv.org/pdf/2506.12261v2

## Abstract-backed summary

Since vision-based manipulation policies are typically trained from data gathered from a single
viewpoint, their performance drops when the view changes during deployment. Naively aggregating
demonstrations from numerous random views is not only costly but also known to destabilize learning,
as excessive visual diversity acts as noise. We present Vantage, a viewpoint selection framework to
fine-tune any pre-trained policy on a small, strategically set of camera poses to induce
viewpoint-agnostic behavior. Instead of relying on costly brute-force search over viewpoints,
Vantage formulates camera placement as an information gain optimization problem in a continuous
space. This approach balances exploration of novel poses with exploitation of promising ones, while
also providing theoretical guarantees about convergence and robustness. Across manipulation tasks
and policy families, Vantage consistently improves success under viewpoint shifts compared to fixed,
grid, or random data selection strategies with only a handful of fine-tuning steps. Experiments
conducted on simulated and real-world setups show that Vantage increases the task success rate by
25% for diffusion policies, and yields robust gains in dynamic-camera settings.

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]

## Source note

- [[sources/0540 - Viewpoint-Agnostic Manipulation Policies with Strategic Vantage Selection]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sreevishakh Vasudevan, Som Sagar, Ransalu Senanayake

