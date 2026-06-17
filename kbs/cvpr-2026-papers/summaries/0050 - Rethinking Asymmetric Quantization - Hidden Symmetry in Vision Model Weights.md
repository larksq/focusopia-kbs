---
doc_type: short
full_text: sources/0050 - Rethinking Asymmetric Quantization - Hidden Symmetry in Vision Model Weights.md
---

# 0050. Rethinking Asymmetric Quantization: Hidden Symmetry in Vision Model Weights

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Asymmetric Quantization: Hidden Symmetry in Vision Model Weights
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mori_Rethinking_Asymmetric_Quantization_Hidden_Symmetry_in_Vision_Model_Weights_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mori_Rethinking_Asymmetric_Quantization_Hidden_Symmetry_in_Vision_Model_Weights_CVPR_2026_paper.pdf

## Abstract-backed summary

Post-training quantization (PTQ) enables rapid deployment of deep pretrained models. In the low-bit
regime, recent PTQ methods for vision models adopt asymmetric quantization (AsymQ), introducing
zero-point offsets to mitigate quantization errors. However, these offsets impose substantial
hardware overhead and fail to fully capture the non-symmetric structure of pretrained weight
distributions, leaving many quantization levels unused.In this paper, we reveal a hidden symmetry in
the pretrained weights: after removing a few sparse outliers, the distribution becomes nearly
symmetric.Accordingly, we propose Dense and Additive Sparse Quantization (DASQ), which decomposes
the weights into dense and sparse matrices.The dense component captures the symmetric structure
around zero, while the sparse component models the removed outliers, and both can be processed in
parallel and can be implemented with efficient zero-point-free computation.Experiments on image
classification, object detection, and instance segmentation show that DASQ surpasses
state-of-the-art PTQ methods with lower BOPs. On an FPGA, DASQ also demonstrates higher accuracy and
lower power consumption than AsymQ at comparable throughput.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/0050 - Rethinking Asymmetric Quantization - Hidden Symmetry in Vision Model Weights]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mori, Masafumi, Gongyo, Shinya, Ambai, Mitsuru

