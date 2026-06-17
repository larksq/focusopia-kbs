---
doc_type: source
venue: CVPR 2026
paper_index: 3525
---

# 3525. Training-Only Heterogeneous Image-Patch-Text Graph Supervision for Advancing Few-Shot Learning Adapters

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mohammad_Training-Only_Heterogeneous_Image-Patch-Text_Graph_Supervision_for_Advancing_Few-Shot_Learning_Adapters_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mohammad_Training-Only_Heterogeneous_Image-Patch-Text_Graph_Supervision_for_Advancing_Few-Shot_Learning_Adapters_CVPR_2026_paper.pdf
- Authors: Mohammad, Mohammed Rahman Sherif Khan, Behera, Ardhendu, Pradhan, Sandip, Kumar, Swagat, Ahmed, Amr
- Local PDF: not downloaded

## Linked summary

- [[summaries/3525 - Training-Only Heterogeneous Image-Patch-Text Graph Supervision for Advancing Few-Shot Learning Adapters]]

## Concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Abstract

Recent adapter-based CLIP tuning (e.g., Tip-Adapter) is a strong few-shot learner, achieving
efficiency by caching support features for fast prototype matching. However, these methods rely on
global uni-modal feature vectors, overlooking fine-grained patch relations and their structural
alignment with class text. To bridge this gap without incurring inference costs, we introduce a
novel asymmetric training-only framework. Instead of altering the lightweight adapter, we construct
a high-capacity auxiliary Heterogeneous Graph Teacher that operates solely during training. This
teacher (i) integrates multi-scale visual patches and text prompts into a unified graph, (ii)
performs deep cross-modal reasoning via a Modality-aware Graph Transformer (MGT), and (iii) applies
discriminative node filtering to extract high-fidelity class features. Crucially, we employ a
cache-aware dual-objective strategy to supervise this relational knowledge directly into the
Tip-Adapter's key-value cache, effectively upgrading the prototypes while the graph teacher is
discarded at test time. Thus, inference remains identical to Tip-Adapter with zero extra latency or
memory. Across standard 1-16-shot benchmarks, our method consistently establishes a new
state-of-the-art. Ablations confirm that the auxiliary graph supervision, text-guided reasoning, and
node filtering are the essential ingredients for robust few-shot adaptation.

