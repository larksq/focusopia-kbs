---
doc_type: short
full_text: sources/2769 - FOZO - Forward-Only Zeroth-Order Prompt Optimization for Test-Time Adaptation.md
---

# 2769. FOZO: Forward-Only Zeroth-Order Prompt Optimization for Test-Time Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FOZO: Forward-Only Zeroth-Order Prompt Optimization for Test-Time Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FOZO_Forward-Only_Zeroth-Order_Prompt_Optimization_for_Test-Time_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FOZO_Forward-Only_Zeroth-Order_Prompt_Optimization_for_Test-Time_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-Time Adaptation (TTA) is essential for enabling deep learning models to handle real-world data
distribution shifts. However, current approaches face significant limitations: backpropagation-based
methods are not suitable for low-end deployment devices, due to their high computation and memory
requirements, as well as their tendency to modify model weights during adaptation; while traditional
backpropagation-free techniques exhibit constrained adaptation capabilities. In this work, we
propose Forward-Only Zeroth-Order Optimization (FOZO), a novel and practical backpropagation-free
paradigm for TTA. FOZO leverages a memory-efficient zeroth-order prompt optimization, which is led
by objectives optimizing both intermediate feature statistics and prediction entropy. To ensure
efficient and stable adaptation over the out-of-distribution data stream, we introduce a dynamically
decaying perturbation scale during zeroth-order gradient estimation and theoretically prove its
convergence under the TTA data stream assumption. Extensive continual adaptation experiments on
ImageNet-C, ImageNet-R, and ImageNet-Sketch demonstrate FOZO's superior performance, achieving
59.52% Top-1 accuracy on ImageNet-C (5K, level 5) and outperforming main gradient-based methods and
SOTA forward-only FOA (58.13%). Furthermore, FOZO exhibits strong generalization on quantized (INT8)
models. These findings demonstrate that FOZO is a highly competitive solution for TTA deployment in
resource-limited scenarios. Code: https://github.com/eVI-group-SCU/FOZO

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2769 - FOZO - Forward-Only Zeroth-Order Prompt Optimization for Test-Time Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xingyu, Wang, Tao

