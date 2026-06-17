---
doc_type: short
full_text: sources/3842 - Enhancing Descriptive Captions with Visual Attributes for Multimodal Perception.md
---

# 3842. Enhancing Descriptive Captions with Visual Attributes for Multimodal Perception

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Descriptive Captions with Visual Attributes for Multimodal Perception
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Enhancing_Descriptive_Captions_with_Visual_Attributes_for_Multimodal_Perception_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Enhancing_Descriptive_Captions_with_Visual_Attributes_for_Multimodal_Perception_CVPR_2026_paper.pdf

## Abstract-backed summary

Training Large Multimodality Models (LMMs) relies on descriptive image caption that connects image
and language. Existing methods for generating such captions often rely on distilling the captions
from pretrained LMMs, constructing them from publicly available internet images, or even generating
them through human annotation. However, these strategies can fall short in terms of precision and
granularity, particularly when dealing with complex visual reasoning tasks. In this paper, we
propose to leverage off-the-shelf visual specialists, which were trained from annotated images
initially not for image captioning, for enhancing the image caption. Our approach, named
Cap-Workflow, explores object low-level and fine-grained attributes (e.g., depth, emotion and
fine-grained categories) and object relations (e.g., relative location and human-object-interaction
(HOI)), and combine the attributes into the descriptive caption. By systematically integrating these
rich attributes into the generated captions, Cap-Workflow significantly improves the descriptive
quality of the captions, providing a deeper and more nuanced understanding of the visual content.
Experiments demonstrate that such visual specialists are able to improve the performance for visual
understanding tasks as well as reasoning that benefits from more accurate visual understanding. The
source code and datasets are available at https://github.com/syp2ysy/Cap-Workflow.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3842 - Enhancing Descriptive Captions with Visual Attributes for Multimodal Perception]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Yanpeng, Hao, Jing, Zhu, Ke, Liu, Jiang-Jiang, Li, Xiaofan, Zhao, Na, Li, Zechao, Wang, Jingdong

