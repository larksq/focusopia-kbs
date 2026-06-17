---
doc_type: short
full_text: sources/1299 - VideoNet - A Large-Scale Dataset for Domain-Specific Action Recognition.md
---

# 1299. VideoNet: A Large-Scale Dataset for Domain-Specific Action Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** VideoNet: A Large-Scale Dataset for Domain-Specific Action Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yadav_VideoNet_A_Large-Scale_Dataset_for_Domain-Specific_Action_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yadav_VideoNet_A_Large-Scale_Dataset_for_Domain-Specific_Action_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Videos are unique in their ability to capture actions which transcend multiple frames. Accordingly,
action recognition has long been a quintessential task for video models. Unfortunately, due to a
lack of sufficiently diverse and challenging data, modern vision-language models (VLMs) are no
longer evaluated on their action recognition capabilities. To revitalize action recognition in the
era of VLMs, we advocate for a returned focus on domain-specific actions. To this end, we introduce
VideoNet, a domain-specific action recognition benchmark covering 1,087 distinct actions from 38
domains. VLMs struggle immensely on VideoNet, with Gemini 2.5 Pro performing only 15.8 percentage
points better than random chance. To improve model performance we provide in-context demonstrations,
but only see a 3% boost in VLM performance compared to a 13% increase in non-expert human accuracy,
suggesting that VLMs are poor few-shot learners. At last, we collect a large-scale training dataset
containing nearly 500k video question-answer pairs. Fine-tuning an open-weight 4B model on our data,
we surpass all Gemini models on the VideoNet benchmark. We release all of our data, inviting the
community to explore new techniques to improve domain-specific action recognition capabilities and
few-shot learning in video models.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1299 - VideoNet - A Large-Scale Dataset for Domain-Specific Action Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yadav, Tanush, Salehi, Mohammadreza, Park, Jae Sung, Ramanujan, Vivek, Hajishirzi, Hannaneh, Choi, Yejin, Farhadi, Ali, Tripathi, Rohun, Krishna, Ranjay

