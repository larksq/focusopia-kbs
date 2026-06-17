---
doc_type: short
full_text: sources/2217 - Planning in 8 Tokens - A Compact Discrete Tokenizer for Latent World Model.md
---

# 2217. Planning in 8 Tokens: A Compact Discrete Tokenizer for Latent World Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Planning in 8 Tokens: A Compact Discrete Tokenizer for Latent World Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Planning_in_8_Tokens_A_Compact_Discrete_Tokenizer_for_Latent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Planning_in_8_Tokens_A_Compact_Discrete_Tokenizer_for_Latent_CVPR_2026_paper.pdf

## Abstract-backed summary

World models provide a powerful framework for simulating environment dynamics conditioned on actions
or instructions, enabling downstream tasks such as action planning or policy learning.Recent
approaches leverage world models as learned simulators, but its application to decision-time
planning remains computationally prohibitive for real-time control.A key bottleneck lies in latent
representations: conventional tokenizers encode each observation into hundreds of tokens, making
planning both slow and resource-intensive.To address this, we propose CompACT, a discrete tokenizer
that compresses each observation into as few as 8 tokens, drastically reducing computational cost
while preserving essential information for planning.An action-conditioned world model that occupies
CompACT tokenizer achieves competitive planning performance with orders-of-magnitude faster
planning, offering a practical step toward real-world deployment of world models.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2217 - Planning in 8 Tokens - A Compact Discrete Tokenizer for Latent World Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Dongwon, Seo, Gawon, Lee, Jinsung, Cho, Minsu, Kwak, Suha

