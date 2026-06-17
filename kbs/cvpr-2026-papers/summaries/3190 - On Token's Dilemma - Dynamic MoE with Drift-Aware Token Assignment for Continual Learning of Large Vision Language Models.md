---
doc_type: short
full_text: sources/3190 - On Token's Dilemma - Dynamic MoE with Drift-Aware Token Assignment for Continual Learning of Large Vision Language Models.md
---

# 3190. On Token's Dilemma: Dynamic MoE with Drift-Aware Token Assignment for Continual Learning of Large Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** On Token's Dilemma: Dynamic MoE with Drift-Aware Token Assignment for Continual Learning of Large Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_On_Tokens_Dilemma_Dynamic_MoE_with_Drift-Aware_Token_Assignment_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_On_Tokens_Dilemma_Dynamic_MoE_with_Drift-Aware_Token_Assignment_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Continual Instruction Tuning aims to continually enhance Large Vision Language Models
(LVLMs) by learning from new data without forgetting previously acquired knowledge. Mixture of
Experts (MoE) architectures naturally facilitate this by incrementally adding new experts and
expanding routers while keeping the existing ones frozen. However, despite expert isolation,
MoE-based continual learners still suffer from forgetting due to routing-drift: old-task tokens
become mistakenly attracted to newly added experts, degrading performance on prior tasks. We analyze
the failure mode at the token level and reveal the token's dilemma: ambiguous and old tokens in
new-task data offer minimal learning benefit yet induce forgetting when routed to new experts, due
to their ambiguous routing assignment during training. Motivated by this, we propose LLaVA-DyMoE, a
dynamic MoE framework that incrementally expands the MoE with drift-aware token assignment. We
characterize token types via their routing score distributions and apply targeted regularization.
Specifically, a token-level assignment guidance steers ambiguous and old tokens away from new
experts to preserve established routing patterns and alleviate routing-drift, while complementary
routing score regularizations enforce expert-group separation and promote new-expert specialization.
Extensive experiments demonstrate that our LLaVA-DyMoE effectively mitigates routing-drift-induced
forgetting, achieving over a 7% gain in mean final accuracy and a 12% reduction in forgetting
compared to baselines. The project page is zhaoc5.github.io/DyMoE.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3190 - On Token's Dilemma - Dynamic MoE with Drift-Aware Token Assignment for Continual Learning of Large Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Chongyang, Li, Mingsong, Lu, Haodong, Gong, Dong

