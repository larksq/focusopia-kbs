---
doc_type: source
venue: CVPR 2026
paper_index: 1214
---

# 1214. Think Visually, Reason Textually: Vision-Language Synergy in Abstract Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Think_Visually_Reason_Textually_Vision-Language_Synergy_in_Abstract_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Think_Visually_Reason_Textually_Vision-Language_Synergy_in_Abstract_Reasoning_CVPR_2026_paper.pdf
- Authors: Zhang, Beichen, Zang, Yuhang, Dong, Xiaoyi, Cao, Yuhang, Duan, Haodong, Lin, Dahua, Wang, Jiaqi
- Local PDF: not downloaded

## Linked summary

- [[summaries/1214 - Think Visually, Reason Textually - Vision-Language Synergy in Abstract Reasoning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

Abstract reasoning from minimal examples remains a core unsolved problem for frontier foundation
models such as GPT-5. These models still fail to infer structured transformation rules from a
handful of examples, which is a key hallmark of human intelligence. The Abstraction and Reasoning
Corpus for Artificial General Intelligence (ARC-AGI) provides a rigorous testbed for this
capability, demanding conceptual rule induction and transfer to novel tasks. Most existing methods
treat ARC-AGI as a purely textual reasoning task, overlooking the fact that humans rely heavily on
visual abstraction when solving such puzzles. However, our experiments reveal a paradox: naively
rendering ARC-AGI grids as images degrades performance due to imprecise rule execution. This leads
to our central hypothesis that vision and language possess complementary strengths across distinct
reasoning stages: vision supports global pattern abstraction and verification, whereas language
specializes in symbolic rule formulation and precise execution. Building on this insight, we
introduce two synergistic strategies: (1) Vision-Language Synergy Reasoning (VLSR), which decomposes
ARC-AGI into modality-aligned subtasks; and (2) Modality-Switch Self-Correction (MSSC), which
leverages vision to verify text-based reasoning for intrinsic error correction. Extensive
experiments demonstrate that our approach yields up to a 4.33% improvement over text-only baselines
across diverse flagship models and multiple ARC-AGI tasks. Our findings suggest that unifying visual
abstraction with linguistic reasoning is a crucial step toward achieving generalizable, human-like
intelligence.

