---
doc_type: short
full_text: sources/3872 - Protect to Adapt - Orthogonal Subspace Control with Ranked Negative-Prompt Curriculum for Few-Shot Action Recognition.md
---

# 3872. Protect to Adapt: Orthogonal Subspace Control with Ranked Negative-Prompt Curriculum for Few-Shot Action Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Protect to Adapt: Orthogonal Subspace Control with Ranked Negative-Prompt Curriculum for Few-Shot Action Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Protect_to_Adapt_Orthogonal_Subspace_Control_with_Ranked_Negative-Prompt_Curriculum_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Protect_to_Adapt_Orthogonal_Subspace_Control_with_Ranked_Negative-Prompt_Curriculum_CVPR_2026_paper.pdf

## Abstract-backed summary

Adapting Vision-Language Models (VLMs) to few-shot action recognition (FSAR) often trades accuracy
for stability: task-specific gains can trigger catastrophic forgetting of domain-general knowledge
and reduce inter-class margins. In few-shot episodes, each query is contrasted with only one
positive class and a few negatives, so the text encoder sees limited prompt diversity and rarely
observes hard counter-examples near decision boundaries. We propose Protect-to-Adapt (P2A), a
parameter-efficient fine-tuning method with two complementary modules. Orthogonal Subspace Control
(OSC) estimates a principal semantic subspace of the pre-trained backbone and constrains low-rank
updates to its orthogonal complement, preserving domain-general semantics while allowing
task-specific adaptation. Ranked Negative-prompt Curriculum (RNC) uses a large language model to
generate verifier-filtered negative prompts with increasing difficulty. These class-specific hard
counter-examples enlarge margins and sharpen decision boundaries under few-shot conditions. With
only 2% of backbone parameters trainable, P2A achieves state-of-the-art performance on five FSAR
benchmarks and substantially reduces catastrophic forgetting in a cross-dataset continual-learning
setting where the model is adapted sequentially to multiple video datasets without replay.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3872 - Protect to Adapt - Orthogonal Subspace Control with Ranked Negative-Prompt Curriculum for Few-Shot Action Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Hantao, Yan, Yan, Gao, Junlong, Wang, Hanzi

