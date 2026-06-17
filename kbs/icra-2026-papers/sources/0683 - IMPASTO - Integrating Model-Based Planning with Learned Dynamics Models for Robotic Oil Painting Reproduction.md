---
doc_type: source
venue: ICRA 2026
paper_index: 683
---

# 0683. IMPASTO: Integrating Model-Based Planning with Learned Dynamics Models for Robotic Oil Painting Reproduction

## Provenance

- arXiv: http://arxiv.org/abs/2603.29315v1
- PDF: https://arxiv.org/pdf/2603.29315v1
- Authors: Yingke Wang, Hao Li, Yifeng Zhu, Hong-Xing Yu, Ken Goldberg, Li Fei-Fei, Jiajun Wu, Yunzhu Li, Ruohan Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0683 - IMPASTO - Integrating Model-Based Planning with Learned Dynamics Models for Robotic Oil Painting Reproduction]]

## Concepts

- [[concepts/closed-loop|Closed Loop]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Abstract

Robotic reproduction of oil paintings using soft brushes and pigments requires force-sensitive
control of deformable tools, prediction of brushstroke effects, and multi-step stroke planning,
often without human step-by-step demonstrations or faithful simulators. Given only a sequence of
target oil painting images, can a robot infer and execute the stroke trajectories, forces, and
colors needed to reproduce it? We present IMPASTO, a robotic oil-painting system that integrates
learned pixel dynamics models with model-based planning. The dynamics models predict canvas updates
from image observations and parameterized stroke actions; a receding-horizon model predictive
control optimizer then plans trajectories and forces, while a force-sensitive controller executes
strokes on a 7-DoF robot arm. IMPASTO integrates low-level force control, learned dynamics models,
and high-level closed-loop planning, learns solely from robot self-play, and approximates human
artists' single-stroke datasets and multi-stroke artworks, outperforming baselines in reproduction
accuracy. Project website: https://impasto-robopainting.github.io/

