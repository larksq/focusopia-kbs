---
doc_type: short
full_text: sources/0417 - LASAR - Towards Spatio-temporal Reasoning with Latent Cognitive Map.md
---

# 0417. LASAR: Towards Spatio-temporal Reasoning with Latent Cognitive Map

**Source type:** CVPR 2026 accepted paper
**Paper title:** LASAR: Towards Spatio-temporal Reasoning with Latent Cognitive Map
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_LASAR_Towards_Spatio-temporal_Reasoning_with_Latent_Cognitive_Map_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_LASAR_Towards_Spatio-temporal_Reasoning_with_Latent_Cognitive_Map_CVPR_2026_paper.pdf

## Abstract-backed summary

A fundamental challenge in embodied AI is verifying if agents build internal models of spatial
structure or merely learn to mimic task-specific expert trajectories. This is critical as
foundational approaches rooted in action-centric tasks (e.g., VLN) and reasoning-centric tasks
(e.g., EQA) often share a common limitation: they lack a learning signal that forces them to encode
fine-grained spatial relationships (like topology or distance) over long-range, fragmented
experiences. To address this, we first propose LASAR, an architecture featuring a dual-memory system
designed to maintain both episodic experiences and a semantic cognitive map. We then introduce
Spatio-temporal Contextual Representation Learning (ST-CRL), a contrastive objective designed to
train this architecture. ST-CRL leverages spatio-temporal cues from cognitive queries generated
through annotated spatio-temporal context in simulation to build sample pairs, thereby forming the
internal cognitive map from the agent's experiences. Experiments demonstrate that our method
achieves 2%-3.5% gains in both zero-shot generalization on standard VLN-CE and VSI-Bench benchmarks.
We also demonstrate that our proposed cognitive map has high self-consistency.

## Key concepts

- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]

## Source note

- [[sources/0417 - LASAR - Towards Spatio-temporal Reasoning with Latent Cognitive Map]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Jinzhou, Liu, Sidi, Xiu, Waikit, Chen, Weixing, Wang, Keze

