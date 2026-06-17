---
doc_type: short
full_text: sources/3089 - Hierarchical Process Reward Models are Symbolic Vision Learners.md
---

# 3089. Hierarchical Process Reward Models are Symbolic Vision Learners

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hierarchical Process Reward Models are Symbolic Vision Learners
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Hierarchical_Process_Reward_Models_are_Symbolic_Vision_Learners_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Hierarchical_Process_Reward_Models_are_Symbolic_Vision_Learners_CVPR_2026_paper.pdf

## Abstract-backed summary

Symbolic computer vision represents diagrams through explicit logical rules and structured
representations, enabling interpretable understanding in machine vision. This requires fundamentally
different learning paradigms from pixel-based visual models. Symbolic visual learners parse diagrams
into geometric primitives--points, lines, and shapes--whereas pixel-based learners operate on
textures and colors. We propose a novel self-supervised symbolic auto-encoder, where the encoder
parses diagrams into structured primitives and their relations, and the decoder compiles them back
into executable code that reproduces the original diagrams. Central to this architecture is SymHPR
(Symbolic Hierarchical Process Reward Modeling), which applies hierarchical step-level rewards to
enforce point-on-line, line-on-shape, and shape-on-relation consistency. Since reinforcement
learning collapses under vanilla GRPO, our proposed stabilized strategies balance exploration and
exploitation. Built upon the symbolic learner, we design two pipelines: one replaces the MLLM's
visual encoder with the symbolic encoder; the other feeds interpretable symbolic parses directly to
the LLM to guide reasoning. Evaluations across reconstruction, perception, and reasoning tasks
demonstrate the effectiveness of our approach: achieving a 98.2% reduction in MSE for geometric
diagram reconstruction, surpassing GPT-4o by 0.6% with a 7B model on chart reconstruction, and
improving by +13% on the MathGlance perception benchmark, and by +3% on MathVerse and GeoQA
reasoning benchmarks.

## Key concepts

- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3089 - Hierarchical Process Reward Models are Symbolic Vision Learners]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shan, Chen, Aotian, Zou, Kai, Gu, Jindong, Xue, Yuan, van den Hengel, Anton

