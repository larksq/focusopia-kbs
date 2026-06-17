---
doc_type: short
full_text: sources/0688 - Vision-Oriented Lightweight Neural Architecture Search with Budget-Adaptive Evaluation.md
---

# 0688. Vision-Oriented Lightweight Neural Architecture Search with Budget-Adaptive Evaluation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vision-Oriented Lightweight Neural Architecture Search with Budget-Adaptive Evaluation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_Vision-Oriented_Lightweight_Neural_Architecture_Search_with_Budget-Adaptive_Evaluation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_Vision-Oriented_Lightweight_Neural_Architecture_Search_with_Budget-Adaptive_Evaluation_CVPR_2026_paper.pdf

## Abstract-backed summary

In the deep-learning-based computer vision community, Neural Architecture Search (NAS) has become
the de-facto tool for acquiring task-optimal network structures. Nevertheless, NAS methods are
trapped in a fundamental accuracy-efficiency dilemma: training-based approaches deliver reliable
performance but incur prohibitive search costs, whereas training-free strategies are ultra-fast but
often yield relatively unreliable rankings. To reconcile this conflict, we propose a vision-oriented
lightweight training-based NAS framework. We first design six micro vision tasks whose training time
is negligible, yet together they probe a broad spectrum of representational capacities. Built upon
these tasks, we introduce a budget-adaptive performance evaluator to produce the most accurate
ranking attainable within the limit. Experiments on popular NAS benchmarks show that our method
achieves a ranking correlation higher than existing methods. Furthermore, we construct a search
space from prevalent neural blocks and run our method at a cost close to training-free methods; the
discovered architecture surpasses the current state-of-the-art under identical training recipes. Our
codes are available at https://github.com/fanyi-plus/tf-nas.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/0688 - Vision-Oriented Lightweight Neural Architecture Search with Budget-Adaptive Evaluation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Yi, Yang, Yu-Bin

