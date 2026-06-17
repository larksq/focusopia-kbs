---
doc_type: short
full_text: sources/0425 - CCCaption - Dual-Reward Reinforcement Learning for Complete and Correct Image Captioning.md
---

# 0425. CCCaption: Dual-Reward Reinforcement Learning for Complete and Correct Image Captioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** CCCaption: Dual-Reward Reinforcement Learning for Complete and Correct Image Captioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_CCCaption_Dual-Reward_Reinforcement_Learning_for_Complete_and_Correct_Image_Captioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_CCCaption_Dual-Reward_Reinforcement_Learning_for_Complete_and_Correct_Image_Captioning_CVPR_2026_paper.pdf

## Abstract-backed summary

Image captioning remains a fundamental task for vision-language understanding, yet ground-truth
supervision still relies predominantly on human-annotated references.Because human annotations
reflect subjective preferences and expertise, ground-truth captions are often incomplete or even
incorrect, which in turn limits caption models.We argue that caption quality should be assessed by
two objective aspects: completeness (does the caption cover all salient visual facts?) and
correctness (are the descriptions true with respect to the image?).To this end, we introduce
CCCaption: a dual-reward reinforcement learning framework with a dedicated fine-tuning corpus that
explicitly optimizes these properties to generate Complete and Correct Captions.For completeness, we
use diverse LVLMs to disentangle the image into a set of visual queries, and reward captions that
answer more of these queries, with a dynamic query sampling strategy to improve training
efficiency.For correctness, we penalize captions that contain hallucinations by validating the
authenticity of sub-caption queries, which are derived from the caption decomposition.Our symmetric
dual-reward optimization jointly maximizes completeness and correctness, guiding models toward
captions that better satisfy these objective criteria. Extensive experiments across standard
captioning benchmarks show consistent improvements, offering a principled path to training caption
models beyond human-annotation imitation.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0425 - CCCaption - Dual-Reward Reinforcement Learning for Complete and Correct Image Captioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Zhijiang, Wang, Linhua, Qi, Jiaxin, Jiang, Weihao, Hou, Peng, Zeng, Anxiang, Huang, Jianqiang

