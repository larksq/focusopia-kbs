---
doc_type: short
full_text: sources/1603 - Learning to Focus and Precise Cropping - A Reinforcement Learning Framework with Information Gaps and Grounding Loss for MLLMs.md
---

# 1603. Learning to Focus and Precise Cropping:A Reinforcement Learning Framework with Information Gaps and Grounding Loss for MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Focus and Precise Cropping:A Reinforcement Learning Framework with Information Gaps and Grounding Loss for MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Learning_to_Focus_and_Precise_CroppingA_Reinforcement_Learning_Framework_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Learning_to_Focus_and_Precise_CroppingA_Reinforcement_Learning_Framework_with_CVPR_2026_paper.pdf

## Abstract-backed summary

To enhance the perception and reasoning capabilities of multimodal large language models in complex
visual scenes, recent research has introduced agent-based workflows. In these works, MLLMs
autonomously utilize image cropping tool to analyze regions of interest for question answering.
While existing training strategies, such as those employing supervised fine-tuning and reinforcement
learning, have made significant progress, our empirical analysis reveals a key limitation. We
demonstrate the model's strong reliance on global input and its weak dependence on the details
within the cropped region. To address this issue, we propose a novel two-stage reinforcement
learning framework that does not require trajectory supervision. In the first stage, we introduce
the "Information Gap" mechanism by adjusting the granularity of the global image. This mechanism
trains the model to answer questions by focusing on cropped key regions, driven by the information
gain these regions provide. The second stage further enhances cropping precision by incorporating a
grounding loss, using a small number of bounding box annotations. Experiments show that our method
significantly enhances the model's attention to cropped regions, enabling it to achieve
state-of-the-art performance on high-resolution visual question-answering benchmarks. Our method
provides a more efficient approach for perceiving and reasoning fine-grained details in MLLMs. Code
is available at: https://github.com/XuanPu-Z/LFPC.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1603 - Learning to Focus and Precise Cropping - A Reinforcement Learning Framework with Information Gaps and Grounding Loss for MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Xuanpu, Tan, Zhentao, Sheng, Dianmo, Chen, Tianxiang, Liu, Yao, Wu, Yue, Gong, Tao, Chu, Qi, Yu, Nenghai

