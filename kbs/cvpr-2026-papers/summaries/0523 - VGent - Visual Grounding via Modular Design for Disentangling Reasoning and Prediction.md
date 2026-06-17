---
doc_type: short
full_text: sources/0523 - VGent - Visual Grounding via Modular Design for Disentangling Reasoning and Prediction.md
---

# 0523. VGent: Visual Grounding via Modular Design for Disentangling Reasoning and Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** VGent: Visual Grounding via Modular Design for Disentangling Reasoning and Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_VGent_Visual_Grounding_via_Modular_Design_for_Disentangling_Reasoning_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_VGent_Visual_Grounding_via_Modular_Design_for_Disentangling_Reasoning_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Current visual grounding models are either based on a Multimodal Large Language Model (MLLM) that
performs auto-regressive decoding, which is slow and risks hallucinations, or on re-aligning an LLM
with vision features to learn new special or object tokens for grounding, which may undermine the
LLM's pretrained reasoning ability. In contrast, we propose **VGent**, a modular encoder-decoder
architecture that explicitly disentangles high-level reasoning and low-level bounding box
prediction. Specifically, a frozen MLLM serves as the encoder to provide untouched powerful
reasoning capabilities, while a decoder takes high-quality boxes proposed by detectors as queries
and selects target box(es) via cross-attending on encoder's hidden states. This design fully
leverages advances in both object detection and MLLM, avoids the pitfalls of auto-regressive
decoding, and enables fast inference. Moreover, it supports modular upgrades of both the encoder and
decoder to benefit the whole system: we introduce (i) **QuadThinker**, an RL-based training paradigm
for enhancing multi-target reasoning ability of the encoder; (ii) **mask-aware label** for resolving
detection-segmentation ambiguity; and (iii) **global target recognition** to improve the recognition
of all the targets which benefits the selection among augmented proposals. Experiments on
multi-target visual grounding benchmarks show that VGent achieves a new state-of-the-art with
**+20.6%** F1 improvement over prior methods, and further boosts gIoU by **+8.2%** and cIoU by
**+5.8%** under visual reference challenges, while maintaining constant, fast inference latency.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0523 - VGent - Visual Grounding via Modular Design for Disentangling Reasoning and Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Weitai, Kuen, Jason, Ren, Mengwei, Wei, Zijun, Yan, Yan, Liu, Kangning

