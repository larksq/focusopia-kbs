---
doc_type: short
full_text: sources/0408 - Uncertainty Comes for Free - Human-In-The-Loop Policies with Diffusion Models.md
---

# 0408. Uncertainty Comes for Free: Human-In-The-Loop Policies with Diffusion Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Uncertainty Comes for Free: Human-In-The-Loop Policies with Diffusion Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.01876v3
- PDF: https://arxiv.org/pdf/2503.01876v3

## Abstract-backed summary

Human-in-the-loop (HitL) robot deployment has gained significant attention in both academia and
industry as a semi-autonomous paradigm that enables human operators to intervene and adjust robot
behaviors at deployment time, improving success rates. However, continuous human monitoring and
intervention can be highly labor-intensive and impractical when deploying a large number of robots.
To address this limitation, we propose a method that allows diffusion policies to actively seek
human assistance only when necessary, reducing reliance on constant human oversight. To achieve
this, we leverage the generative process of diffusion policies to compute an uncertainty-based
metric based on which the autonomous agent can decide to request operator assistance at deployment
time, without requiring any operator interaction during training. Additionally, we show that the
same method can be used for efficient data collection for fine-tuning diffusion policies in order to
improve their autonomous performance. Experimental results from simulated and real-world
environments demonstrate that our approach enhances policy performance during deployment for a
variety of scenarios.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0408 - Uncertainty Comes for Free - Human-In-The-Loop Policies with Diffusion Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhanpeng He, Yifeng Cao, Matei Ciocarlie

