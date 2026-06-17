---
doc_type: short
full_text: sources/0879 - mVLM - A Vision Language Model for mNPUs.md
---

# 0879. mVLM: A Vision Language Model for mNPUs

**Source type:** CVPR 2026 accepted paper
**Paper title:** mVLM: A Vision Language Model for mNPUs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_mVLM_A_Vision_Language_Model_for_mNPUs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_mVLM_A_Vision_Language_Model_for_mNPUs_CVPR_2026_paper.pdf

## Abstract-backed summary

The proliferation of low-power intelligent processors with integrated Neural Processing Units
(NPUs), called mNPUs, has created new opportunities for on-device generative AI, benefitting end
devices like smart wearables and small robots. However, deploying Vision-Language Models (VLMs) on
mNPUs is severely hindered by stringent memory constraints and limited operator support. To bridge
this critical gap, we propose mVLM, the first lightweight-oriented VLM architecture designed for
mNPUs. It is comprised of our proposed OverMod encoder and AttSSM decoder. OverMod is a lightweight
dynamic convolutional network inspired by biomimetic vision, incorporating our novel Global Spatial
Modulation mechanism to enable adaptive, high-fidelity feature extraction using only NPU-friendly
operators. AttSSM leverages a highly efficient State Space Model (SSM) core, augmented with
multi-scale feature fusion and Global Context Dynamic Modulation mechanism, to perform robust
sequential modeling. Furthermore, we introduce a coordinated full-parameter quantization strategy
that preserves precision across the encoder-decoder boundary, alongside hand-optimized operators for
unsupported modules like SSMs. mVLM achieves a competitive CIDEr score of 117.8 on the COCO Karpathy
test split and, for the first time, demonstrates the feasibility of millisecond-level VLM inference
on a mNPU platform.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0879 - mVLM - A Vision Language Model for mNPUs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zijie, Fan, Guiyun, Yang, Zhaoxing, Ding, Rong, Jin, Haiming

