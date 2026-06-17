---
doc_type: source
venue: ICRA 2026
paper_index: 1230
---

# 1230. Diffusion Stabilizer Policy for Automated Surgical Robot Manipulations

## Provenance

- arXiv: http://arxiv.org/abs/2503.01252v2
- PDF: https://arxiv.org/pdf/2503.01252v2
- Authors: Chonlam Ho, Jianshu Hu, Lei Song, Hesheng Wang, Qi Dou, Yutong Ban
- Local PDF: not downloaded

## Linked summary

- [[summaries/1230 - Diffusion Stabilizer Policy for Automated Surgical Robot Manipulations]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-been|Have Been]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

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

