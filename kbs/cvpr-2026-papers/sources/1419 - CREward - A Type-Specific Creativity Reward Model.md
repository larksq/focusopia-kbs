---
doc_type: source
venue: CVPR 2026
paper_index: 1419
---

# 1419. CREward: A Type-Specific Creativity Reward Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_CREward_A_Type-Specific_Creativity_Reward_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_CREward_A_Type-Specific_Creativity_Reward_Model_CVPR_2026_paper.pdf
- Authors: Han, Jiyeon, Mahdavi-Amiri, Ali, Zhang, Hao, Jeong, Haedong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1419 - CREward - A Type-Specific Creativity Reward Model]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Creativity is a complex phenomenon. When it comes to representing and assessing creativity, treating
it as a single undifferentiated quantity would appear naive and under-whelming. In this work, we
learn the first type-specific creativity reward model, coined CREward, which spans three creativity
"axes," geometry, material, and texture, to allow us to view creativity through the lens of the
image formation pipeline. To build our reward model, we first conduct a human benchmark evaluation
to capture human perception of creativity for each type across various creative images. We then
analyze the correlation between human judgments and predictions by large vision-language models
(LVLMs), confirming that LVLMs exhibit strong alignment with human perception. Building on this
observation, we collect LVLM-generated labels to train our CREward model that is applicable to both
evaluation and generation of creative images. We explore three applications of CREward: creativity
assessment, explainable creativity, and creative sample acquisition for both human design
inspiration and guiding creative generation through low-rank adaptation.

