---
doc_type: short
full_text: sources/2915 - COT-FM - Cluster-wise Optimal Transport Flow Matching.md
---

# 2915. COT-FM: Cluster-wise Optimal Transport Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** COT-FM: Cluster-wise Optimal Transport Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chiang_COT-FM_Cluster-wise_Optimal_Transport_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chiang_COT-FM_Cluster-wise_Optimal_Transport_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce COT-FM, a general framework that reshapes the probability path in Flow Matching (FM) to
achieve faster and more reliable generation. FM models often produce curved trajectories due to
random or batch-wise couplings, which increase discretization error and reduce sample quality.
COT-FM fixes this by clustering target samples and assigning each cluster a dedicated source
distribution obtained by reversing pretrained FM models. This divide-and-conquer strategy yields
more accurate local transport and significantly straighter vector fields, all without changing the
model architecture. As a plug-and-play approach, COT-FM consistently accelerates sampling and
improves generation quality across 2D datasets, image benchmarks, and robotic manipulation tasks.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/2915 - COT-FM - Cluster-wise Optimal Transport Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chiang, Chiensheng, Tu, Kuan-Hsun, Liao, Jia-Wei, Chou, Cheng-Fu, Ke, Tsung-Wei

