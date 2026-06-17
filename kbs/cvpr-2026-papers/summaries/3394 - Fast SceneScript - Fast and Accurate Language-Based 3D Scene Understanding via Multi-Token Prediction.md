---
doc_type: short
full_text: sources/3394 - Fast SceneScript - Fast and Accurate Language-Based 3D Scene Understanding via Multi-Token Prediction.md
---

# 3394. Fast SceneScript: Fast and Accurate Language-Based 3D Scene Understanding via Multi-Token Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fast SceneScript: Fast and Accurate Language-Based 3D Scene Understanding via Multi-Token Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Fast_SceneScript_Fast_and_Accurate_Language-Based_3D_Scene_Understanding_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Fast_SceneScript_Fast_and_Accurate_Language-Based_3D_Scene_Understanding_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent perception-generalist approaches based on language models have achieved state-of-the-art
results across diverse tasks, including 3D scene layout estimation and 3D object detection, via
unified architecture and interface. However, these approaches rely on autoregressive next-token
prediction, which is inherently slow. In this work, we introduce Fast SceneScript, a novel
structured language model for accurate and efficient 3D scene understanding. Our method employs
multi-token prediction (MTP) to reduce the number of autoregressive iterations and significantly
accelerate inference. While MTP improves speed, unreliable token predictions can significantly
reduce accuracy. To filter out unreliable tokens, we adapt self-speculative decoding (SSD) for
structured language models and introduce confidence-guided decoding (CGD) with an improved scoring
mechanism for token reliability. Furthermore, we design a parameter-efficient mechanism that reduces
the parameter overhead of MTP. Extensive experiments on synthetic and real-world benchmarks
demonstrate that Fast SceneScript can generate up to 9 tokens per decoder inference step without
compromising accuracy, while adding only 7.5% additional parameters.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3394 - Fast SceneScript - Fast and Accurate Language-Based 3D Scene Understanding via Multi-Token Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Ruihong, Shi, Xuepeng, Bailo, Oleksandr, Manfredi, Marco, Gevers, Theo

