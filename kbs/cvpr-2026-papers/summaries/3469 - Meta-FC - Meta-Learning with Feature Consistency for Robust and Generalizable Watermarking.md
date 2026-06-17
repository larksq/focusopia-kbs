---
doc_type: short
full_text: sources/3469 - Meta-FC - Meta-Learning with Feature Consistency for Robust and Generalizable Watermarking.md
---

# 3469. Meta-FC: Meta-Learning with Feature Consistency for Robust and Generalizable Watermarking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Meta-FC: Meta-Learning with Feature Consistency for Robust and Generalizable Watermarking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Meta-FC_Meta-Learning_with_Feature_Consistency_for_Robust_and_Generalizable_Watermarking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Meta-FC_Meta-Learning_with_Feature_Consistency_for_Robust_and_Generalizable_Watermarking_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep learning-based watermarking has made remarkable progress in recent years. To achieve robustness
against various distortions, current methods commonly adopt a training strategy where a \underline s
ingle \underline r andom \underline d istortion (SRD) is chosen as the noise layer in each training
batch. However, the SRD strategy treats distortions independently within each batch, neglecting the
inherent relationships among different types of distortions and causing optimization conflicts
across batches. To address this issue, we propose a novel training strategy that enhances robustness
and generalization via \underline meta -learning with \underline f eature \underline c onsistency
(Meta-FC). Specifically, we randomly sample multiple distortions from the noise pool to construct a
meta-training task, while holding out one distortion as a simulated "unknown" distortion for the
meta-testing phase.Through meta-learning, the model is encouraged to identify and utilize neurons
that exhibit stable activations across different types of distortions, mitigating the optimization
conflicts caused by the random sampling of diverse distortions in each batch.To further promote the
transformation of stable activations into distortion-invariant representations, we introduce a
feature consistency loss that constrains the decoded features of the same image subjected to
different distortions to remain consistent.Extensive experiments demonstrate that, compared to the
SRD training strategy, Meta-FC improves the robustness and generalization of various watermarking
models by an average of 1.59%, 4.71%, and 2.38% under high-intensity, combined, and unknown
distortions. Code has been made \href https://github.com/007-li/Meta-FC open-source .

## Key concepts

- [[concepts/digital-image-forensics|Digital Image Forensics]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/generative-model-attribution|Generative Model Attribution]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/3469 - Meta-FC - Meta-Learning with Feature Consistency for Robust and Generalizable Watermarking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yuheng, Chen, Weitong, Zhu, Chengcheng, Zhang, Jiale, Ge, Chunpeng, Wu, Di, Long, Guodong

