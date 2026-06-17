---
doc_type: short
full_text: sources/2779 - QuantVLA - Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models.md
---

# 2779. QuantVLA: Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** QuantVLA: Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_QuantVLA_Scale-Calibrated_Post-Training_Quantization_for_Vision-Language-Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_QuantVLA_Scale-Calibrated_Post-Training_Quantization_for_Vision-Language-Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language-action (VLA) models unify perception, language, and control for embodied agents but
face significant challenges in practical deployment due to rapidly increasing compute and memory
demands, especially as models scale to longer horizons and larger backbones. To address these
bottlenecks, we introduce QuantVLA, a training-free post-training quantization (PTQ) framework that,
to our knowledge, is the first PTQ approach for VLA systems and the first to successfully quantize a
diffusion transformer (DiT) action head. QuantVLA incorporates three scale-calibrated components:
(1) a selective quantization layout that integerizes all linear layers in both the language backbone
and the DiT while keeping attention projections in floating point to preserve the original operator
schedule; (2) attention temperature matching, a lightweight per-head scaling mechanism that
stabilizes attention logits and is folded into the dequantization scales at inference; and (3)
output head balancing, a per-layer residual interface calibration that mitigates post-projection
energy drift. The framework requires no additional training, uses only a small unlabeled calibration
buffer, and supports integer kernels for low-bit weights and activations while leaving the
architecture unchanged. Across representative VLA models on LIBERO, QuantVLA exceeds the task
success rates of full-precision baselines, achieves about 70% relative memory savings on the
quantized components, providing a practical pathway toward scalable low-bit embodied intelligence
under strict compute, memory, and power constraints.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2779 - QuantVLA - Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jingxuan, Hsieh, Yunta, Wan, Zhongwei, Lin, Haokun, Wang, Xin, Wang, Ziqi, Lei, Yingtie, Zhang, Mi

