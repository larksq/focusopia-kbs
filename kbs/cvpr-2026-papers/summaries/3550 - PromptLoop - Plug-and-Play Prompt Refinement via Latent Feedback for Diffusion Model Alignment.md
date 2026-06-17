---
doc_type: short
full_text: sources/3550 - PromptLoop - Plug-and-Play Prompt Refinement via Latent Feedback for Diffusion Model Alignment.md
---

# 3550. PromptLoop: Plug-and-Play Prompt Refinement via Latent Feedback for Diffusion Model Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** PromptLoop: Plug-and-Play Prompt Refinement via Latent Feedback for Diffusion Model Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_PromptLoop_Plug-and-Play_Prompt_Refinement_via_Latent_Feedback_for_Diffusion_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_PromptLoop_Plug-and-Play_Prompt_Refinement_via_Latent_Feedback_for_Diffusion_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent progress, reinforcement learning (RL)-based fine-tuning of diffusion models often
struggles with generalization, composability, and robustness against reward hacking. Recent studies
have explored prompt refinement as a modular alternative, but most adopt a feed-forward approach
that applies a single refined prompt throughout the entire sampling trajectory, thereby failing to
fully leverage the sequential nature of reinforcement learning. To address this, we introduce
PromptLoop, a plug-and-play RL framework that incorporates latent feedback into step-wise prompt
refinement. Rather than modifying diffusion model weights, a multimodal large language model (MLLM)
is trained with RL to iteratively update prompts based on intermediate latent states of diffusion
models. This design achieves a structural analogy to the Diffusion RL approach, while retaining the
flexibility and generality of prompt-based alignment. Extensive experiments across diverse reward
functions and diffusion backbones demonstrate that PromptLoop (i) achieves effective reward
optimization, (ii) generalizes seamlessly to unseen models, (iii) composes orthogonally with
existing alignment methods, and (iv) mitigates over-optimization and reward hacking while
introducing only a practically negligible inference overhead.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/3550 - PromptLoop - Plug-and-Play Prompt Refinement via Latent Feedback for Diffusion Model Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Suhyeon, Ye, Jong Chul

