---
doc_type: short
full_text: sources/2629 - Noise-Aware Few-Shot Learning through Bi-directional Multi-View Prompt Alignment.md
---

# 2629. Noise-Aware Few-Shot Learning through Bi-directional Multi-View Prompt Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Noise-Aware Few-Shot Learning through Bi-directional Multi-View Prompt Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Niu_Noise-Aware_Few-Shot_Learning_through_Bi-directional_Multi-View_Prompt_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Niu_Noise-Aware_Few-Shot_Learning_through_Bi-directional_Multi-View_Prompt_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models offer strong few-shot capability through prompt tuning but remain vulnerable
to noisy labels, which can corrupt prompts and degrade cross-modal alignment. Existing approaches
struggle because they often lack the ability to model fine-grained semantic cues and to adaptively
separate clean from noisy signals. To address these challenges, we propose NA-MVP, a framework for
Noise-Aware few-shot learning through bi-directional Multi-View Prompt alignment. NA-MVP is built
upon a key conceptual shift: robust prompt learning requires moving from global matching to
region-aware alignment that explicitly distinguishes clean cues from noisy ones. To realize this,
NA-MVP employs (1) multi-view prompts combined with unbalanced optimal transport to achieve
fine-grained patch-to-prompt correspondence while suppressing unreliable regions; (2) a
bi-directional prompt design that captures complementary clean-oriented and noise-aware cues,
enabling the model to focus on stable semantics; and (3) an alignment-guided selective refinement
strategy that uses optimal transport to correct only mislabeled samples while retaining reliable
data. Experiments on synthetic and real-world noisy benchmarks demonstrate that NA-MVP consistently
outperforms state-of-the-art baselines, confirming its effectiveness in enabling robust few-shot
learning under noisy supervision.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/prompt-learning|Prompt Learning]]

## Source note

- [[sources/2629 - Noise-Aware Few-Shot Learning through Bi-directional Multi-View Prompt Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Niu, Lu, Xue, Cheng

