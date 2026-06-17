---
doc_type: short
full_text: sources/3311 - Widget2Code - From Visual Widgets to UI Code via Multimodal LLMs.md
---

# 3311. Widget2Code: From Visual Widgets to UI Code via Multimodal LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Widget2Code: From Visual Widgets to UI Code via Multimodal LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Widget2Code_From_Visual_Widgets_to_UI_Code_via_Multimodal_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Widget2Code_From_Visual_Widgets_to_UI_Code_via_Multimodal_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

User interface to code (UI2Code) aims to generate executable code that can faithfully reconstruct a
given input UI. Prior work focuses largely on web pages and mobile screens, leaving app widgets
underexplored. Unlike web or mobile UIs with rich hierarchical context, widgets are compact,
context-free micro-interfaces that summarize key information through dense layouts and iconography
under strict spatial constraints. Moreover, while (image, code) pairs are widely available for web
or mobile UIs, widget designs are proprietary and lack accessible markup. We formalize this setting
as the Widget-to-Code (Widget2Code) and introduce an image-only widget benchmark with fine-grained,
multi-dimensional evaluation metrics. Benchmarking shows that although generalized multimodal large
language models (MLLMs) outperform specialized UI2Code methods, they still produce unreliable and
visually inconsistent code. To address these limitations, we develop a baseline that jointly
advances perceptual understanding and structured code generation. At the perceptual level, we follow
widget design principles to assemble atomic components into complete layouts, equipped with icon
retrieval and UI composition modules. At the system level, we design an end-to-end infrastructure,
WidgetFactory, which includes a framework-agnostic widget-tailored domain-specific language
(WidgetDSL) and a compiler that translates it into multiple front-end implementations (e.g., React,
HTML). An adaptive rendering module further refines spatial dimensions to satisfy compactness
constraints. Together, these contributions substantially enhance visual fidelity, establishing a
strong baseline and unified infrastructure for future Widget2Code research.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3311 - Widget2Code - From Visual Widgets to UI Code via Multimodal LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Houston H., Zhang, Tao, Lin, Baoze, Xue, Yuanqi, Zhu, Yincheng, Liu, Huan, Gu, Li, Ye, Linfeng, Wang, Ziqiang, Zuo, Xinxin, Wang, Yang, Yu, Yuanhao, Chi, Zhixiang

