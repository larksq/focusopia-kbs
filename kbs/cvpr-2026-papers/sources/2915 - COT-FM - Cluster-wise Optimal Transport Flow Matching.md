---
doc_type: source
venue: CVPR 2026
paper_index: 2915
---

# 2915. COT-FM: Cluster-wise Optimal Transport Flow Matching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chiang_COT-FM_Cluster-wise_Optimal_Transport_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chiang_COT-FM_Cluster-wise_Optimal_Transport_Flow_Matching_CVPR_2026_paper.pdf
- Authors: Chiang, Chiensheng, Tu, Kuan-Hsun, Liao, Jia-Wei, Chou, Cheng-Fu, Ke, Tsung-Wei
- Local PDF: not downloaded

## Linked summary

- [[summaries/2915 - COT-FM - Cluster-wise Optimal Transport Flow Matching]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

We introduce COT-FM, a general framework that reshapes the probability path in Flow Matching (FM) to
achieve faster and more reliable generation. FM models often produce curved trajectories due to
random or batch-wise couplings, which increase discretization error and reduce sample quality.
COT-FM fixes this by clustering target samples and assigning each cluster a dedicated source
distribution obtained by reversing pretrained FM models. This divide-and-conquer strategy yields
more accurate local transport and significantly straighter vector fields, all without changing the
model architecture. As a plug-and-play approach, COT-FM consistently accelerates sampling and
improves generation quality across 2D datasets, image benchmarks, and robotic manipulation tasks.

