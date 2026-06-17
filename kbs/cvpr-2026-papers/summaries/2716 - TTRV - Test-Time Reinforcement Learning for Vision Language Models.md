---
doc_type: short
full_text: sources/2716 - TTRV - Test-Time Reinforcement Learning for Vision Language Models.md
---

# 2716. TTRV: Test-Time Reinforcement Learning for Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** TTRV: Test-Time Reinforcement Learning for Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Singh_TTRV_Test-Time_Reinforcement_Learning_for_Vision_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Singh_TTRV_Test-Time_Reinforcement_Learning_for_Vision_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing methods for extracting reward signals in Reinforcement Learning typically rely on labeled
data and dedicated training splits, a setup that contrasts with how humans learn directly from their
environment.In this work, we propose TTRV to enhance vision-language understanding by adapting the
model on-the-fly at inference time, without the need for any labeled data.Concretely, we enhance the
Group Relative Policy Optimization (GRPO) framework by designing rewards based on the frequency of
the base model's output, while inferring on each test sample multiple times.Further, we also propose
to control the diversity of the model's output by simultaneously rewarding the model for obtaining
low entropy of the output empirical distribution.Our approach delivers consistent gains across both
object recognition and visual question answering (VQA), with improvements of up to 52.4% and 29.8%,
respectively, and average boosts of 24.6% and 10.0% across 16 datasets. Remarkably, on image
recognition, TTRV applied to Intern-VL-8B surpasses GPT-4o by an average of 2.3% over 8 benchmarks,
while remaining highly competitive on VQA, demonstrating that test-time reinforcement learning can
match or exceed the strongest proprietary models. Finally, we find many interesting properties of
test-time RL for VLMs: for example, even in extremely data-constrained scenarios, where adaptation
is performed on a single randomly chosen unlabeled test example, \method still yields non-trivial
improvements of up to 5.5% in recognition tasks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2716 - TTRV - Test-Time Reinforcement Learning for Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Singh, Akshit, Marjit, Shyam, Lin, Wei, Gavrikov, Paul, Yeung-Levy, Serena, Kuehne, Hilde, Feris, Rogerio, Doveh, Sivan, Glass, James, Mirza, M. Jehanzeb

