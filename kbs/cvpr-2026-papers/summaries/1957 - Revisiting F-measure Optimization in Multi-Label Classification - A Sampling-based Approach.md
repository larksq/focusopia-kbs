---
doc_type: short
full_text: sources/1957 - Revisiting F-measure Optimization in Multi-Label Classification - A Sampling-based Approach.md
---

# 1957. Revisiting F-measure Optimization in Multi-Label Classification: A Sampling-based Approach

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting F-measure Optimization in Multi-Label Classification: A Sampling-based Approach
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Revisiting_F-measure_Optimization_in_Multi-Label_Classification_A_Sampling-based_Approach_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Revisiting_F-measure_Optimization_in_Multi-Label_Classification_A_Sampling-based_Approach_CVPR_2026_paper.pdf

## Abstract-backed summary

The F-measure is a widely used metric in multi-label classification, where multiple labels are
predicted simultaneously for a single instance. The optimal prediction rule for F-measure requires
estimating q^2+1 probabilities, where q is the number of labels. Existing approaches train q
multinomial estimators (multi-class classifiers) to directly estimate these probabilities, followed
by a matrix multiplication for making predictions. However, this method has two major drawbacks.
First, the matrix multiplication incurs a time complexity of \mathcal O (q^3), which becomes
computationally expensive for large q. Second, training multinomial estimators is challenging due to
the sparsity of the underlying distributions, which results from the inherent imbalance in
multi-label datasets and is further exacerbated by the label transformation required by the method
itself. In this paper, we first demonstrate that matrix multiplication can be reformulated as a
series of convolutions by exploiting a special structure in the matrix. These convolutions can then
be efficiently computed using the Fast Fourier Transform (FFT), reducing the time complexity to
\mathcal O (q^2\log q). To avoid multinomial label transformation, we propose an indirect
sampling-then-estimation approach to estimate the required probabilities. This method trains only q
binary estimators instead of multinomial ones, thereby alleviating the sparsity issue, simplifying
the training process, and improving performance. We provide theoretical guarantees for the
consistency of the proposed sampling-based method and demonstrate its effectiveness through
extensive experiments on diverse datasets. The code is available in:
https://github.com/ZixunWang/MLC-F1-Sampling.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/1957 - Revisiting F-measure Optimization in Multi-Label Classification - A Sampling-based Approach]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zixun

