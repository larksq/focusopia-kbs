---
doc_type: short
full_text: sources/1230 - Diffusion Stabilizer Policy for Automated Surgical Robot Manipulations.md
---

# 1230. Diffusion Stabilizer Policy for Automated Surgical Robot Manipulations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Diffusion Stabilizer Policy for Automated Surgical Robot Manipulations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.01252v2
- PDF: https://arxiv.org/pdf/2503.01252v2

## Abstract-backed summary

Intelligent surgical robots have the potential to revolutionize clinical practice by enabling more
precise and automated surgical procedures. However, the automation of such robot for surgical tasks
remains under-explored compared to recent advancements in solving household manipulation tasks.
These successes have been largely driven by (1) advanced models, such as transformers and diffusion
models, and (2) large-scale data utilization. Aiming to extend these successes to the domain of
surgical robotics, we propose a diffusion-based policy learning framework, called Diffusion
Stabilizer Policy (DSP), which enables training with imperfect or even failed trajectories. Our
approach consists of two stages: first, we train the diffusion stabilizer policy using only clean
data. Then, the policy is continuously updated using a mixture of clean and perturbed data, with
filtering based on the prediction error on actions. Comprehensive experiments conducted in various
surgical environments demonstrate the superior performance of our method in perturbation-free
settings and its robustness when handling perturbed demonstrations.

## Key concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-been|Have Been]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/1230 - Diffusion Stabilizer Policy for Automated Surgical Robot Manipulations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chonlam Ho, Jianshu Hu, Lei Song, Hesheng Wang, Qi Dou, Yutong Ban

