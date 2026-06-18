# Masked Skill Token Training for Hierarchical Off-Dynamics Transfer

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Masked Skill Token Training for Hierarchical Off-Dynamics Transfer
- OpenReview: https://openreview.net/forum?id=K4ngUOra9m
- PDF URL: https://openreview.net/pdf/b71d9ffa3e6fe943193b07c51bd50dec614d185e.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0019__K4ngUOra9m__masked-skill-token-training-for-hierarchical-off-dynamics-transfer.pdf
- Local PDF status: existing (3906539 bytes)
- Venue: ICLR 2026 Poster
- Primary area: reinforcement learning
- Authors: Zeyu Feng, Haiyan Yin, Yew-Soon Ong, Harold Soh
- Keywords: Tranfser Learning, Skills, Hierarchical RL, Embodied AI

## TLDR
No TLDR provided.

## Abstract
Generalizing policies across environments with altered dynamics remains a key challenge in reinforcement learning, particularly in offline settings where direct interaction or fine-tuning is impractical. We introduce Masked Skill Token Training (MSTT), a fully offline hierarchical RL framework that enables policy transfer using observation-only demonstrations. MSTT constructs a discrete skill space via unsupervised trajectory tokenization and trains a skill-conditioned value function using masked Bellman updates, which simulate dynamics shifts by selectively disabling skills. A diffusion-based trajectory generator, paired with feasibility-based filtering, enables the agent to execute valid, temporally extended actions without requiring action labels or access to the target environment. Our results in both discrete and continuous domains demonstrate the potential of mask-guided planning for robust generalization under dynamics shifts. To our knowledge, MSTT is the first work to explore masking as a mechanism for simulating and generalizing across off-dynamics environments. It marks a promising step toward scalable, structure-aware transfer and opens avenues to explore multi-goal conditioning, and extensions to more complex, real-world scenarios.
