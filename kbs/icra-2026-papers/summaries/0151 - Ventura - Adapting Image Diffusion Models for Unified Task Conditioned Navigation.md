---
doc_type: short
full_text: sources/0151 - Ventura - Adapting Image Diffusion Models for Unified Task Conditioned Navigation.md
---

# 0151. Ventura: Adapting Image Diffusion Models for Unified Task Conditioned Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Ventura: Adapting Image Diffusion Models for Unified Task Conditioned Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.01388v1
- PDF: https://arxiv.org/pdf/2510.01388v1

## Abstract-backed summary

Robots must adapt to diverse human instructions and operate safely in unstructured, open-world
environments. Recent Vision-Language models (VLMs) offer strong priors for grounding language and
perception, but remain difficult to steer for navigation due to differences in action spaces and
pretraining objectives that hamper transferability to robotics tasks. Towards addressing this, we
introduce VENTURA, a vision-language navigation system that finetunes internet-pretrained image
diffusion models for path planning. Instead of directly predicting low-level actions, VENTURA
generates a path mask (i.e. a visual plan) in image space that captures fine-grained, context-aware
navigation behaviors. A lightweight behavior-cloning policy grounds these visual plans into
executable trajectories, yielding an interface that follows natural language instructions to
generate diverse robot behaviors. To scale training, we supervise on path masks derived from
self-supervised tracking models paired with VLM-augmented captions, avoiding manual pixel-level
annotation or highly engineered data collection setups. In extensive real-world evaluations, VENTURA
outperforms state-of-the-art foundation model baselines on object reaching, obstacle avoidance, and
terrain preference tasks, improving success rates by 33% and reducing collisions by 54% across both
seen and unseen scenarios. Notably, we find that VENTURA generalizes to unseen combinations of
distinct tasks, revealing emergent compositional capabilities. Videos, code, and additional
materials: https://venturapath.github.io

## Key concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0151 - Ventura - Adapting Image Diffusion Models for Unified Task Conditioned Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Arthur Zhang, Xiangyun Meng, Luca Calliari, Dong-Ki Kim, Shayegan Omidshafiei, Joydeep Biswas, Ali Agha, Amirreza Shaban

