---
doc_type: short
full_text: sources/3176 - Chain of World - World Model Thinking in Latent Motion.md
---

# 3176. Chain of World: World Model Thinking in Latent Motion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chain of World: World Model Thinking in Latent Motion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Chain_of_World_World_Model_Thinking_in_Latent_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Chain_of_World_World_Model_Thinking_in_Latent_Motion_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models are promising for embodied intelligence, yet they often overlook
the predictive and temporal-causal structure underlying visual dynamics. World-model VLAs address
this by predicting future frames, but waste capacity reconstructing redundant backgrounds. To
overcome these limitations, we introduce CoWVLA, a new "Chain of World" paradigm that unifies
world-model temporal reasoning with a disentangled latent motion representation. First, a pretrained
video VAE serves as a latent motion extractor, explicitly factorizing video segments into structure
and motion latents. Then, during pre-training, the VLA learns from an instruction and an initial
frame to infer a continuous latent motion chain and predict the segment's terminal frame. Finally,
during co-fine-tuning, this latent dynamic is aligned with discrete action prediction by jointly
modeling sparse keyframes and action sequences in a unified autoregressive decoder. This design
preserves the world-model benefits of temporal reasoning and world knowledge while retaining the
compactness and interpretability of latent actions, enabling efficient visuomotor learning.
Extensive experiments on robotic simulation benchmarks show that CoWVLA outperforms existing
world-model and latent-action approaches and achieves moderate computational efficiency,
highlighting its potential as a more effective VLA pretraining paradigm. Project website:
https://fx-hit.github.io/cowvla-io.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3176 - Chain of World - World Model Thinking in Latent Motion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Fuxiang, Di, Donglin, Tang, Lulu, Zhang, Xuancheng, Fan, Lei, Li, Hao, Chen, Wei, Su, Tonghua, Ma, Baorui

