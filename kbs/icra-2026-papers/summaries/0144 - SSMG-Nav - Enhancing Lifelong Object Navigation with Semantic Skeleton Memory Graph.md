---
doc_type: short
full_text: sources/0144 - SSMG-Nav - Enhancing Lifelong Object Navigation with Semantic Skeleton Memory Graph.md
---

# 0144. SSMG-Nav: Enhancing Lifelong Object Navigation with Semantic Skeleton Memory Graph

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SSMG-Nav: Enhancing Lifelong Object Navigation with Semantic Skeleton Memory Graph
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.01813v1
- PDF: https://arxiv.org/pdf/2603.01813v1

## Abstract-backed summary

Navigating to out-of-sight targets from human instructions in unfamiliar environments is a core
capability for service robots. Despite substantial progress, most approaches underutilize reusable,
persistent memory, constraining performance in lifelong settings. Many are additionally limited to
single-modality inputs and employ myopic greedy policies, which often induce inefficient
back-and-forth maneuvers (BFMs). To address such limitations, we introduce SSMG-Nav, a framework for
object navigation built on a \textit{Semantic Skeleton Memory Graph} (SSMG) that consolidates past
observations into a spatially aligned, persistent memory anchored by topological keypoints (e.g.,
junctions, room centers). SSMG clusters nearby entities into subgraphs, unifying entity- and
space-level semantics to yield a compact set of candidate destinations. To support multimodal
targets (images, objects, and text), we integrate a vision-language model (VLM). For each subgraph,
a multimodal prompt synthesized from memory guides the VLM to infer a target belief over
destinations. A long-horizon planner then trades off this belief against traversability costs to
produce a visit sequence that minimizes expected path length, thereby reducing backtracking.
Extensive experiments on challenging lifelong benchmarks and standard ObjectNav benchmarks
demonstrate that, compared to strong baselines, our method achieves higher success rates and greater
path efficiency, validating the effectiveness of SSMG-Nav.

## Key concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/which-often|Which Often]]

## Source note

- [[sources/0144 - SSMG-Nav - Enhancing Lifelong Object Navigation with Semantic Skeleton Memory Graph]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haochen Niu, Lantao Zhang, Xingwu Ji, Rendong Ying, Peilin Liu, Fei Wen

