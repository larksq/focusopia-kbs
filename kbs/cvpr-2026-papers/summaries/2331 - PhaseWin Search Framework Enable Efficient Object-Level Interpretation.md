---
doc_type: short
full_text: sources/2331 - PhaseWin Search Framework Enable Efficient Object-Level Interpretation.md
---

# 2331. PhaseWin Search Framework Enable Efficient Object-Level Interpretation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhaseWin Search Framework Enable Efficient Object-Level Interpretation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_PhaseWin_Search_Framework_Enable_Efficient_Object-Level_Interpretation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_PhaseWin_Search_Framework_Enable_Efficient_Object-Level_Interpretation_CVPR_2026_paper.pdf

## Abstract-backed summary

Attribution is essential for interpreting object-level foundation models. Recent methods based on
submodular subset selection have achieved high faithfulness, but their efficiency limitations hinder
practical deployment in real-world scenarios. To address this, we propose PhaseWin, a novel
phase-window search algorithm that enables faithful region attribution with near-linear complexity.
PhaseWin replaces traditional quadratic-cost greedy selection with a phased coarse-to-fine search,
combining adaptive pruning, windowed fine-grained selection, and dynamic supervision mechanisms to
closely approximate greedy behavior while dramatically reducing model evaluations. Theoretically,
PhaseWin retains near-greedy approximation guarantees under mild monotone submodular assumptions.
Empirically, PhaseWin achieves over 95% of greedy attribution faithfulness using only 20% of the
computational budget, and consistently outperforms other attribution baselines across object
detection and visual grounding tasks with Grounding DINO and Florence-2. PhaseWin establishes a new
state of the art in scalable, high-faithfulness attribution for object-level multimodal models. Code
is available at https://github.com/Qihuai27/phasewin-search.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2331 - PhaseWin Search Framework Enable Efficient Object-Level Interpretation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Zihan, Chen, Ruoyu, Zhang, Junchi, Hu, Yue, Zhang, Hua, Cao, Xiaochun

